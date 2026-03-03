import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppCtx } from "../App";

export default function Navbar() {
  const { user, logout } = useContext(AppCtx);
  const nav = useNavigate();

  function handleLogout() { logout(); nav("/"); }

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(11,15,26,.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div className="container" style={{ display:"flex", alignItems:"center", height:62, gap:32 }}>
        <Link to="/" style={{ fontFamily:"var(--font-head)", fontWeight:800, fontSize:20, letterSpacing:"-0.03em" }}>
          <span style={{ color:"var(--accent-blue)" }}>●</span> LostFinder
        </Link>

        <div style={{ display:"flex", gap:6, flex:1 }}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/browse">Browse</NavLink>
          {user && <NavLink to="/report">Report</NavLink>}
          {user && <NavLink to="/dashboard">My Items</NavLink>}
        </div>

        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          {user ? (
            <>
              <span style={{ fontSize:13, color:"var(--muted)" }}>Hi, {user.name.split(" ")[0]}</span>
              <button className="btn btn-ghost" style={{ padding:"8px 16px" }} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary" style={{ padding:"8px 20px" }}>Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} style={{
      padding:"6px 14px", borderRadius:6, fontSize:14, fontWeight:500,
      color:"var(--muted)", transition:"color .15s",
    }}
    onMouseEnter={e => e.target.style.color = "var(--text)"}
    onMouseLeave={e => e.target.style.color = "var(--muted)"}
    >{children}</Link>
  );
}