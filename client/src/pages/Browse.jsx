import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppCtx } from "../App";
import ItemCard from "../components/ItemCard";

const CATS = [
  "Mobile Phone", "Wallet / Purse", "Keys", "Bag / Backpack",
  "Laptop / Tablet", "ID / Documents", "Jewellery", "Clothing",
  "Pet", "Vehicle", "Other",
];

export default function Browse() {
  const { API } = useContext(AppCtx);
  const [items,   setItems]   = useState([]);
  const [total,   setTotal]   = useState(0);
  const [page,    setPage]    = useState(1);
  const [pages,   setPages]   = useState(1);
  const [loading, setLoading] = useState(false);

  const [type,     setType]     = useState("");
  const [category, setCategory] = useState("");
  const [search,   setSearch]   = useState("");

  // Re-fetch whenever filters or page change
  useEffect(() => { load(); }, [type, category, page]);

  function load() {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 12 });
    if (type)     params.set("type", type);
    if (category) params.set("category", category);
    if (search)   params.set("search", search);

    axios
      .get(`${API}/items?${params}`)
      .then(r => {
        setItems(r.data.items);
        setTotal(r.data.total);
        setPages(r.data.totalPages);
      })
      .finally(() => setLoading(false));
  }

  function handleSearch(e) {
    e.preventDefault();
    setPage(1);
    load();
  }

  function reset() {
    setType("");
    setCategory("");
    setSearch("");
    setPage(1);
  }

  return (
    <div className="container" style={{ padding: "40px 24px" }}>
      {/* Header */}
      <h1 style={{ fontFamily: "var(--font-head)", fontSize: 32, marginBottom: 6 }}>
        Browse Items
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 28 }}>
        {total} item{total !== 1 ? "s" : ""} found
      </p>

      {/* Filters Row */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28, alignItems: "center" }}>
        {/* Search box */}
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, flex: 1, minWidth: 240 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search title, description, location…"
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>
            Search
          </button>
        </form>

        {/* Type filter */}
        <select
          value={type}
          onChange={e => { setType(e.target.value); setPage(1); }}
          style={{ width: 140 }}
        >
          <option value="">All Types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        {/* Category filter */}
        <select
          value={category}
          onChange={e => { setCategory(e.target.value); setPage(1); }}
          style={{ width: 180 }}
        >
          <option value="">All Categories</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Clear button — only shown when filters are active */}
        {(type || category || search) && (
          <button className="btn btn-ghost" onClick={reset} style={{ padding: "10px 16px" }}>
            ✕ Clear
          </button>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <p style={{ color: "var(--muted)", textAlign: "center", padding: "80px 0" }}>
          Loading…
        </p>
      ) : items.length === 0 ? (
        <p style={{ color: "var(--muted)", textAlign: "center", padding: "80px 0" }}>
          No items match your search.
        </p>
      ) : (
        <div className="items-grid">
          {items.map(item => (
            <ItemCard key={item.id} item={item} onUpdate={load} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 40 }}>
          <button
            className="btn btn-ghost"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            ← Prev
          </button>
          <span style={{ padding: "10px 16px", color: "var(--muted)", fontSize: 14 }}>
            Page {page} of {pages}
          </span>
          <button
            className="btn btn-ghost"
            disabled={page === pages}
            onClick={() => setPage(p => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}