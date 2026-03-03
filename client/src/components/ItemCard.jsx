import { useState } from "react";
import ItemModal from "./ItemModal";

const CATEGORY_ICONS = {
  "Mobile Phone": "📱", "Wallet / Purse": "👛", "Keys": "🔑",
  "Bag / Backpack": "🎒", "Laptop / Tablet": "💻", "ID / Documents": "🪪",
  "Jewellery": "💍", "Clothing": "👕", "Pet": "🐾", "Vehicle": "🚗", "Other": "📦",
};

export default function ItemCard({ item, onUpdate }) {
  const [showModal, setShowModal] = useState(false);
  const icon = CATEGORY_ICONS[item.category] || "📦";

  return (
    <>
      <div className="card" style={{ cursor:"pointer" }} onClick={() => setShowModal(true)}>
        {item.image_url ? (
          <img
            src={`http://localhost:5000${item.image_url}`}
            alt={item.title}
            style={{ width:"100%", height:180, objectFit:"cover" }}
          />
        ) : (
          <div style={{
            height:180, display:"flex", alignItems:"center", justifyContent:"center",
            background:"var(--surface2)", fontSize:56,
          }}>{icon}</div>
        )}
        <div style={{ padding:"18px 20px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
            <span className={`badge badge-${item.type}`}>
              {item.type === "lost" ? "🔴 LOST" : "🟢 FOUND"}
            </span>
            {item.status === "resolved" && (
              <span className="badge badge-resolved">✓ Resolved</span>
            )}
          </div>
          <h3 style={{ fontFamily:"var(--font-head)", fontSize:16, marginBottom:6, lineHeight:1.3 }}>{item.title}</h3>
          <p style={{ color:"var(--muted)", fontSize:13, marginBottom:12, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
            {item.description}
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:4, fontSize:12, color:"var(--muted)" }}>
            <span>📍 {item.location}</span>
            <span>📅 {new Date(item.date).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}</span>
            <span>👤 {item.user_name}</span>
          </div>
        </div>
      </div>

      {showModal && (
        <ItemModal item={item} onClose={() => setShowModal(false)} onUpdate={onUpdate} />
      )}
    </>
  );
}