import { useState, useContext } from "react";
import axios from "axios";
import { AppCtx } from "../App";

export default function ContactModal({ item, onClose }) {
  const { API, showToast, user } = useContext(AppCtx);
  const [form, setForm] = useState({
    sender_name:  user?.name  || "",
    sender_email: user?.email || "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })); }

  async function send() {
    if (!form.sender_name || !form.sender_email || !form.message)
      return showToast("All fields required", "error");
    setLoading(true);
    try {
      await axios.post(`${API}/items/${item.id}/messages`, form);
      showToast("Message sent! The poster will be in touch.");
      onClose();
    } catch { showToast("Failed to send", "error"); }
    setLoading(false);
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth:440 }}>
        <h3 style={{ fontFamily:"var(--font-head)", fontSize:20, marginBottom:4 }}>Contact Poster</h3>
        <p style={{ color:"var(--muted)", fontSize:13, marginBottom:24 }}>
          Regarding: <strong style={{ color:"var(--text)" }}>{item.title}</strong>
        </p>

        <div className="form-group">
          <label>Your Name</label>
          <input value={form.sender_name} onChange={set("sender_name")} placeholder="Full name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.sender_email} onChange={set("sender_email")} placeholder="you@email.com" />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea rows={4} value={form.message} onChange={set("message")} placeholder="Describe how you can help or provide claim details..." />
        </div>

        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={send} disabled={loading}>
            {loading ? "Sending…" : "Send Message"}
          </button>
        </div>
      </div>
    </div>
  );
}