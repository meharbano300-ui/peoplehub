import { useEffect, useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import Header from "../components/Header";
import UserCard from "../components/UserCard";
import { ErrorState, Loading } from "../components/Status";
import { getUsers } from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const load = () => {
    setStatus("loading");
    getUsers()
      .then((data) => { setUsers(data); setStatus("ready"); })
      .catch((e) => { setError(e.message || "Something went wrong."); setStatus("error"); });
  };
  useEffect(load, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => [u.name, u.username, u.email, u.company.name, u.address.city].some((f) => f.toLowerCase().includes(q)));
  }, [users, query]);

  return (
    <>
      <Header />
      <main className="container page">
        <div className="page-head">
          <div>
            <h1>Team directory</h1>
            <p className="muted">{status === "ready" ? `${filtered.length} of ${users.length} people` : "Everyone in one place"}</p>
          </div>
          <div className="search">
            <Search size={18} />
            <input type="search" placeholder="Search by name, email, company or city" aria-label="Search users" value={query} onChange={(e) => setQuery(e.target.value)} />
            {query && <button className="icon-btn" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}
          </div>
        </div>

        {status === "loading" && <Loading label="Loading people…" />}
        {status === "error" && <ErrorState message={error} onRetry={load} />}
        {status === "ready" && filtered.length === 0 && (
          <div className="status"><SearchX size={28} /><p>No one matches “{query}”. Try a different name or city.</p></div>
        )}
        {status === "ready" && filtered.length > 0 && (
          <div className="grid">{filtered.map((u) => <UserCard key={u.id} user={u} />)}</div>
        )}
      </main>
    </>
  );
}
