import { useState, useContext } from "react";
import axios from "axios";
import { AppCtx } from "../App";
import ContactModal from "./ContactModal";

export default function ItemModal({ item, onClose, onUpdate }) {
  const { user, API, showToast } = useContext(AppCtx);
  const [contact, setContact] = useState(false);
  const isOwner = user && user.id === item.user_id;

  async function toggleStatus() {
    const newStatus = item.status === "active" ? "resolved" : "active";
    try {
      await axios.patch(`${API}/items/${item.id}/status`, { status: newStatus });
      showToast(`Marked as ${newStatus}`);
      onUpdate?.();
      onClose();
    } catch { showToast("Error updating status", "error"); }
  }

  async function deleteItem() {
    if (!confirm("Delete this item?")) return;
    try {
      await axios.delete(`${API}/items/${item.id}`);
      showToast("Item deleted");
      onUpdate?.();
      onClose();
    } catch { showToast("Error deleting", "error"); }
  }

  return (
    <>
      <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="modal-box">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <span className={`badge badge-${item.type}`}>{item.type === "lost" ? "🔴 LOST" : "🟢 FOUND"}</span>
              {item.status === "resolved" && <span className="badge badge-resolved">✓ Resolved</span>}
            </div>
            <button onClick={onClose} style={{ background:"none", border:"none", color:"var(--muted)", fontSize:22, cursor:"pointer", lineHeight:1 }}>✕</button>
          </div>

          {item.image_url && (
            <img
              src={`http://localhost:5000${item.image_url}`}
              alt={item.title}
              style={{ width:"100%", height:220, objectFit:"cover", borderRadius:10, marginBottom:20 }}
            />
          )}

          <h2 style={{ fontFamily:"var(--font-head)", fontSize:22, marginBottom:12 }}>{item.title}</h2>
          <p style={{ color:"var(--muted)", marginBottom:20, lineHeight:1.7 }}>{item.description}</p>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
            {[
              ["📦 Category", item.category],
              ["📍 Location", item.location],
              ["📅 Date", new Date(item.date).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })],
              ["👤 Posted by", item.user_name],
              ["✉️ Email", item.user_email],
              item.user_phone && ["📞 Phone", item.user_phone],
            ].filter(Boolean).map(([label, val]) => (
              <div key={label} style={{ background:"var(--surface2)", borderRadius:8, padding:"10px 14px" }}>
                <div style={{ fontSize:11, color:"var(--muted)", marginBottom:2, textTransform:"uppercase", letterSpacing:".05em" }}>{label}</div>
                <div style={{ fontSize:14, fontWeight:500 }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {!isOwner && item.status === "active" && (
              <button className="btn btn-primary" onClick={() => setContact(true)}>
                💬 Contact Poster
              </button>
            )}
            {isOwner && (
              <>
                <button className={`btn ${item.status === "active" ? "btn-success" : "btn-ghost"}`} onClick={toggleStatus}>
                  {item.status === "active" ? "✓ Mark Resolved" : "↺ Reopen"}
                </button>
                <button className="btn btn-danger" onClick={deleteItem}>🗑 Delete</button>
              </>
            )}
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>

      {contact && (
        <ContactModal item={item} onClose={() => setContact(false)} />
      )}
    </>
  );
}