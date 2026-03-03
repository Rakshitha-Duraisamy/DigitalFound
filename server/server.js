const express  = require("express");
const cors     = require("cors");
const mongoose = require("mongoose");
const multer   = require("multer");
const path     = require("path");
const fs       = require("fs");
const crypto   = require("crypto");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Your MongoDB connection string ─────────────────────────
// Local:   mongodb://localhost:27017/lostfinder
// Atlas:   mongodb+srv://<user>:<pass>@cluster.mongodb.net/lostfinder
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/lostfinder";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅  MongoDB connected"))
  .catch(err => { console.error("❌  MongoDB error:", err); process.exit(1); });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ── Upload Storage ─────────────────────────────────────────
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename:    (_req, file, cb) => {
    const uid = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
    cb(null, `${uid}${path.extname(file.originalname)}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// ══════════════════════════════════════════════════════════
// MONGOOSE SCHEMAS & MODELS
// ══════════════════════════════════════════════════════════

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  phone:    { type: String, default: null },
  password: { type: String, required: true },
}, { timestamps: true });

const itemSchema = new mongoose.Schema({
  type:        { type: String, required: true, enum: ["lost", "found"] },
  title:       { type: String, required: true },
  category:    { type: String, required: true },
  description: { type: String, required: true },
  location:    { type: String, required: true },
  date:        { type: String, required: true },
  image_url:   { type: String, default: null },
  status:      { type: String, default: "active", enum: ["active", "resolved"] },
  user_id:     { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  user_name:   { type: String, required: true },
  user_email:  { type: String, required: true },
  user_phone:  { type: String, default: null },
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
  item_id:      { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
  sender_name:  { type: String, required: true },
  sender_email: { type: String, required: true },
  message:      { type: String, required: true },
}, { timestamps: true });

const User    = mongoose.model("User",    userSchema);
const Item    = mongoose.model("Item",    itemSchema);
const Message = mongoose.model("Message", messageSchema);

// ══════════════════════════════════════════════════════════
// AUTH HELPERS
// ══════════════════════════════════════════════════════════

const hashPwd  = (p) => crypto.createHash("sha256").update(p).digest("hex");
const sessions = new Map(); // token → userId  (use JWT in production)

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token || !sessions.has(token))
    return res.status(401).json({ error: "Unauthorized" });
  req.userId = sessions.get(token);
  next();
}
function makeToken(userId) {
  const t = Buffer.from(`${userId}:${crypto.randomBytes(16).toString("hex")}`).toString("base64");
  sessions.set(t, userId.toString());
  return t;
}

// ══════════════════════════════════════════════════════════
// AUTH ROUTES
// ══════════════════════════════════════════════════════════

// POST /api/auth/register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "Name, email and password required" });

    if (await User.findOne({ email }))
      return res.status(409).json({ error: "Email already registered" });

    const user = await User.create({ name, email, phone: phone||null, password: hashPwd(password) });
    res.status(201).json({
      token: makeToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/auth/login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.password !== hashPwd(password))
      return res.status(401).json({ error: "Invalid email or password" });

    res.json({
      token: makeToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/auth/logout
app.post("/api/auth/logout", auth, (req, res) => {
  sessions.delete(req.headers.authorization?.split(" ")[1]);
  res.json({ message: "Logged out" });
});

// GET /api/auth/me
app.get("/api/auth/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ══════════════════════════════════════════════════════════
// ITEMS ROUTES
// ══════════════════════════════════════════════════════════

// GET /api/items
app.get("/api/items", async (req, res) => {
  try {
    const { type, category, status, search, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (type)            filter.type     = type;
    if (category)        filter.category = category;
    if (status === "all") { /* no filter */ }
    else if (status)     filter.status   = status;
    else                 filter.status   = "active";

    if (search) {
      filter.$or = [
        { title:       { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location:    { $regex: search, $options: "i" } },
      ];
    }

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Item.countDocuments(filter);
    const items = await Item.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({ items, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/items/:id
app.get("/api/items/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    const messages = await Message.find({ item_id: item._id }).sort({ createdAt: 1 });
    res.json({ ...item.toObject(), messages });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/items
app.post("/api/items", auth, upload.single("image"), async (req, res) => {
  try {
    const { type, title, category, description, location, date } = req.body;
    if (!type || !title || !category || !description || !location || !date)
      return res.status(400).json({ error: "All fields required" });

    const user = await User.findById(req.userId);
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const item = await Item.create({
      type, title, category, description, location, date,
      image_url: imageUrl,
      user_id:   user._id,
      user_name: user.name,
      user_email: user.email,
      user_phone: user.phone || null,
    });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// PATCH /api/items/:id/status
app.patch("/api/items/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["active", "resolved"].includes(status))
      return res.status(400).json({ error: "Invalid status" });

    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    if (item.user_id.toString() !== req.userId)
      return res.status(403).json({ error: "Forbidden" });

    item.status = status;
    await item.save();
    res.json({ message: "Status updated", status });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE /api/items/:id
app.delete("/api/items/:id", auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    if (item.user_id.toString() !== req.userId)
      return res.status(403).json({ error: "Forbidden" });

    if (item.image_url) {
      const p = path.join(__dirname, item.image_url);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    await Message.deleteMany({ item_id: item._id });
    await item.deleteOne();
    res.json({ message: "Deleted" });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/my-items
app.get("/api/my-items", auth, async (req, res) => {
  try {
    const items = await Item.find({ user_id: req.userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ══════════════════════════════════════════════════════════
// MESSAGES ROUTES
// ══════════════════════════════════════════════════════════

// POST /api/items/:id/messages
app.post("/api/items/:id/messages", async (req, res) => {
  try {
    const { sender_name, sender_email, message } = req.body;
    if (!sender_name || !sender_email || !message)
      return res.status(400).json({ error: "All fields required" });

    if (!await Item.findById(req.params.id))
      return res.status(404).json({ error: "Item not found" });

    const msg = await Message.create({
      item_id: req.params.id,
      sender_name, sender_email, message,
    });
    res.status(201).json(msg);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ══════════════════════════════════════════════════════════
// STATS & CATEGORIES
// ══════════════════════════════════════════════════════════

app.get("/api/stats", async (_req, res) => {
  try {
    const [total, lost, found, resolved, users] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }),
      Item.countDocuments({ status: "resolved" }),
      User.countDocuments(),
    ]);
    res.json({ total, lost, found, resolved, users });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/categories", (_req, res) => res.json([
  "Mobile Phone", "Wallet / Purse", "Keys", "Bag / Backpack",
  "Laptop / Tablet", "ID / Documents", "Jewellery", "Clothing",
  "Pet", "Vehicle", "Other",
]));

// ── Start ──────────────────────────────────────────────────
app.listen(PORT, () =>
  console.log(`✅  Server running → http://localhost:${PORT}`)
);