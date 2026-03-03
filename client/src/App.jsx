import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect, createContext, useContext } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import ReportItem from "./pages/ReportItem";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";

const API = "http://localhost:5000/api";
export const AppCtx = createContext(null);

export default function App() {
  const [user, setUser]   = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("dlf_token"));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      axios.get(`${API}/auth/me`)
        .then(r => setUser(r.data))
        .catch(() => logout());
    }
  }, [token]);

  function login(t, u) {
    localStorage.setItem("dlf_token", t);
    axios.defaults.headers.common["Authorization"] = `Bearer ${t}`;
    setToken(t);
    setUser(u);
  }

  function logout() {
    localStorage.removeItem("dlf_token");
    delete axios.defaults.headers.common["Authorization"];
    setToken(null);
    setUser(null);
  }

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  return (
    <AppCtx.Provider value={{ user, token, login, logout, showToast, API }}>
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/browse"    element={<Browse />} />
        <Route path="/report"    element={user ? <ReportItem /> : <Navigate to="/auth" />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
        <Route path="/auth"      element={user ? <Navigate to="/" /> : <Auth />} />
      </Routes>
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.msg}</div>
      )}
    </AppCtx.Provider>
  );
}