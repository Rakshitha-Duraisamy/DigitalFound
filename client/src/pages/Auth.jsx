import { useState, useContext } from "react";
import axios from "axios";
import { AppCtx } from "../App";

export default function Auth() {
  const { API, login, showToast } = useContext(AppCtx);
  const [mode,    setMode]    = useState("login");
  const [loading, setLoading] = useState(false);
  const [form,    setForm]    = useState({ name:"", email:"", phone:"", password:"" });

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })); }

  async function submit() {
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const { data } = await axios.post(`${API}${endpoint}`, form);
      login(data.token, data.user);
      showToast(mode === "login" ? "Welcome back!" : "Account created!");
    } catch (e) {
      showToast(e.response?.data?.error || "Something went wrong", "error");
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight:"85vh", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"100%", maxWidth:420 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <h1 style={{ fontFamily:"var(--font-head)", fontSize:32, fontWeight:800, marginBottom:8 }}>
            {mode === "login" ? "Welcome back" : "Join LostFinder"}
          </h1>
          <p style={{ color:"var(--muted)" }}>
            {mode === "login" ? "Sign in to manage your reports." : "Create an account to report lost and found items."}
          </p>
        </div>

        <div className="card" style={{ padding:32 }}>
          {mode === "register" && (
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={set("name")} placeholder="Your name" />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" />
          </div>
          {mode === "register" && (
            <div className="form-group">
              <label>Phone (optional)</label>
              <input value={form.phone} onChange={set("phone")} placeholder="+91 00000 00000" />
            </div>
          )}
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={set("password")} placeholder="••••••••" />
          </div>

          <button className="btn btn-primary" onClick={submit} disabled={loading}
            style={{ width:"100%", padding:"13px", fontSize:15, marginTop:8 }}>
            {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </div>

        <p style={{ textAlign:"center", marginTop:18, color:"var(--muted)", fontSize:14 }}>
          {mode === "login" ? "Don't have an account? " : "Already registered? "}
          <button onClick={() => setMode(m => m==="login"?"register":"login")}
            style={{ background:"none", border:"none", color:"var(--accent-blue)", cursor:"pointer", fontWeight:600, fontSize:14 }}>
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}