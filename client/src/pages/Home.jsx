import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AppCtx } from "../App";
import ItemCard from "../components/ItemCard";

export default function Home() {
  const { API } = useContext(AppCtx);
  const [stats, setStats]   = useState({});
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    axios.get(`${API}/stats`).then(r => setStats(r.data));
    axios.get(`${API}/items?limit=6`).then(r => setRecent(r.data.items));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(79,142,247,.2), transparent)",
        borderBottom: "1px solid var(--border)",
        padding: "90px 0 70px",
        textAlign: "center",
      }}>
        <div className="container">
          <div style={{ display:"inline-block", background:"rgba(79,142,247,.1)", border:"1px solid rgba(79,142,247,.3)", borderRadius:20, padding:"4px 16px", fontSize:12, fontWeight:600, color:"var(--accent-blue)", marginBottom:20, letterSpacing:".06em", textTransform:"uppercase" }}>
            Community Lost & Found Platform
          </div>
          <h1 style={{ fontSize:"clamp(36px,6vw,68px)", fontWeight:800, letterSpacing:"-0.04em", marginBottom:20, lineHeight:1.05 }}>
            Reunite People<br />
            <span style={{ color:"var(--accent-blue)" }}>with Lost Items</span>
          </h1>
          <p style={{ fontSize:18, color:"var(--muted)", maxWidth:520, margin:"0 auto 40px" }}>
            Report lost items, share found ones, and help your community come together to recover what matters.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <Link to="/report" className="btn btn-primary" style={{ padding:"13px 30px", fontSize:15 }}>+ Report an Item</Link>
            <Link to="/browse" className="btn btn-ghost"  style={{ padding:"13px 30px", fontSize:15 }}>Browse All Items</Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container" style={{ padding:"48px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(150px,1fr))", gap:16, marginBottom:60 }}>
          {[
            ["Total Reports", stats.total ?? "–", "var(--accent-blue)"],
            ["Lost Items",    stats.lost  ?? "–", "var(--accent-lost)"],
            ["Found Items",   stats.found ?? "–", "var(--accent-found)"],
            ["Resolved",      stats.resolved ?? "–", "#a78bfa"],
            ["Users",         stats.users ?? "–", "#fbbf24"],
          ].map(([label, val, color]) => (
            <div key={label} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, padding:"22px 20px", textAlign:"center" }}>
              <div style={{ fontFamily:"var(--font-head)", fontSize:36, fontWeight:800, color, lineHeight:1 }}>{val}</div>
              <div style={{ fontSize:12, color:"var(--muted)", marginTop:6, textTransform:"uppercase", letterSpacing:".06em" }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Recent */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h2 style={{ fontFamily:"var(--font-head)", fontSize:24 }}>Recent Reports</h2>
          <Link to="/browse" style={{ color:"var(--accent-blue)", fontSize:14 }}>View all →</Link>
        </div>
        {recent.length === 0 ? (
          <p style={{ color:"var(--muted)", textAlign:"center", padding:"60px 0" }}>No items yet. Be the first to report one!</p>
        ) : (
          <div className="items-grid">
            {recent.map(item => <ItemCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </div>
  );
}