import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppCtx } from "../App";

const CATS = ["Mobile Phone","Wallet / Purse","Keys","Bag / Backpack","Laptop / Tablet","ID / Documents","Jewellery","Clothing","Pet","Vehicle","Other"];

export default function ReportItem() {
  const { API, showToast } = useContext(AppCtx);
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({
    type: "lost", title: "", category: "", description: "",
    location: "", date: new Date().toISOString().slice(0,10), image: null,
  });

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })); }

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setForm(f => ({ ...f, image: file }));
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  async function submit() {
    const { type, title, category, description, location, date } = form;
    if (!type || !title || !category || !description || !location || !date)
      return showToast("Please fill all required fields", "error");

    setLoading(true);
    const data = new FormData();
    Object.entries({ type, title, category, description, location, date }).forEach(([k,v]) => data.append(k, v));
    if (form.image) data.append("image", form.image);

    try {
      await axios.post(`${API}/items`, data, { headers: { "Content-Type": "multipart/form-data" } });
      showToast("Item reported successfully!");
      nav("/dashboard");
    } catch { showToast("Error submitting report", "error"); }
    setLoading(false);
  }

  return (
    <div className="container" style={{ padding:"40px 24px", maxWidth:680 }}>
      <h1 style={{ fontFamily:"var(--font-head)", fontSize:32, marginBottom:6 }}>Report an Item</h1>
      <p style={{ color:"var(--muted)", marginBottom:36 }}>
        Fill in the details below to help the community identify and reunite with this item.
      </p>

      {/* Type Toggle */}
      <div style={{ display:"flex", gap:0, marginBottom:28, borderRadius:10, overflow:"hidden", border:"1.5px solid var(--border)" }}>
        {["lost","found"].map(t => (
          <button key={t} onClick={() => setForm(f => ({ ...f, type:t }))}
            style={{
              flex:1, padding:"13px 0", fontFamily:"var(--font-head)", fontWeight:700, fontSize:15,
              background: form.type===t ? (t==="lost" ? "var(--accent-lost)" : "var(--accent-found)") : "transparent",
              color: form.type===t ? (t==="found" ? "#0b0f1a" : "#fff") : "var(--muted)",
              transition:"all .2s",
            }}
          >
            {t === "lost" ? "🔴 I Lost Something" : "🟢 I Found Something"}
          </button>
        ))}
      </div>

      <div className="form-group">
        <label>Title *</label>
        <input value={form.title} onChange={set("title")} placeholder="e.g. Black iPhone 14 Pro" />
      </div>
      <div className="form-group">
        <label>Category *</label>
        <select value={form.category} onChange={set("category")}>
          <option value="">Select category…</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Description *</label>
        <textarea rows={4} value={form.description} onChange={set("description")} placeholder="Describe the item in detail — colour, brand, distinguishing features…" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div className="form-group">
          <label>Location *</label>
          <input value={form.location} onChange={set("location")} placeholder="Where was it lost/found?" />
        </div>
        <div className="form-group">
          <label>Date *</label>
          <input type="date" value={form.date} onChange={set("date")} />
        </div>
      </div>
      <div className="form-group">
        <label>Photo (optional)</label>
        <input type="file" accept="image/*" onChange={handleFile} style={{ padding:"8px 12px" }} />
        {preview && (
          <img src={preview} alt="preview" style={{ marginTop:10, width:"100%", maxHeight:200, objectFit:"cover", borderRadius:8 }} />
        )}
      </div>

      <button className="btn btn-primary" onClick={submit} disabled={loading}
        style={{ width:"100%", padding:"14px", fontSize:16, marginTop:8 }}>
        {loading ? "Submitting…" : "Submit Report"}
      </button>
    </div>
  );
}