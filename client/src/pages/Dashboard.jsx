import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppCtx } from "../App";
import ItemCard from "../components/ItemCard";

export default function Dashboard() {
  const { API, user } = useContext(AppCtx);
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState("all");

  function load() {
    setLoading(true);
    axios.get(`${API}/my-items`).then(r => setItems(r.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  const display = filter === "all" ? items : items.filter(i => i.status === filter || i.type === filter);

  return (
    <div className="container" style={{ padding:"40px 24px" }}>
      <h1 style={{ fontFamily:"var(--font-head)", fontSize:32, marginBottom:4 }}>My Items</h1>
      <p style={{ color:"var(--muted)", marginBottom:28 }}>Manage your reports, {user?.name}.</p>

      {/* Stats */}
      <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:32 }}>
        {[
          ["Total", items.length, "var(--accent-blue)"],
          ["Lost", items.filter(i=>i.type==="lost").length, "var(--accent-lost)"],
          ["Found", items.filter(i=>i.type==="found").length, "var(--accent-found)"],
          ["Resolved", items.filter(i=>i.status==="resolved").length, "#a78bfa"],
        ].map(([label, count, color]) => (
          <div key={label} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12, padding:"16px 24px", minWidth:110 }}>
            <div style={{ fontFamily:"var(--font-head)", fontSize:30, fontWeight:800, color }}>{count}</div>
            <div style={{ fontSize:12, color:"var(--muted)", marginTop:2, textTransform:"uppercase", letterSpacing:".06em" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:24, flexWrap:"wrap" }}>
        {["all","lost","found","resolved"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`btn ${filter===f ? "btn-primary" : "btn-ghost"}`}
            style={{ padding:"8px 18px", fontSize:13, textTransform:"capitalize" }}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color:"var(--muted)", textAlign:"center", padding:"80px 0" }}>Loading…</p>
      ) : display.length === 0 ? (
        <p style={{ color:"var(--muted)", textAlign:"center", padding:"80px 0" }}>
          {filter === "all" ? "You haven't reported any items yet." : `No ${filter} items.`}
        </p>
      ) : (
        <div className="items-grid">
          {display.map(item => <ItemCard key={item.id} item={item} onUpdate={load} />)}
        </div>
      )}
    </div>
  );
}