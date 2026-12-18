import { useMemo, useState } from "react";
import { SearchX, Star } from "lucide-react";
import UserCard from "../components/UserCard";
import { Empty, ErrorState, Loading, PageHead, SearchBox } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getUsers } from "../services/api";

const SORTS = {
  az: ["Name A–Z", (a, b) => a.name.localeCompare(b.name)],
  za: ["Name Z–A", (a, b) => b.name.localeCompare(a.name)],
  company: ["Company", (a, b) => a.company.name.localeCompare(b.company.name)],
  city: ["City", (a, b) => a.address.city.localeCompare(b.address.city)],
};

export default function People() {
  const { favorites } = useApp();
  const { data: users, loading, error, retry } = useFetch(getUsers, []);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("az");
  const [favOnly, setFavOnly] = useState(false);

  const list = useMemo(() => {
    if (!users) return [];
    const q = query.trim().toLowerCase();
    return users
      .filter((u) => !favOnly || favorites.includes(u.id))
      .filter((u) => !q || [u.name, u.username, u.email, u.company.name, u.address.city].some((f) => f.toLowerCase().includes(q)))
      .sort(SORTS[sort][1]);
  }, [users, query, sort, favOnly, favorites]);

  return (
    <>
      <PageHead title="People" sub={users ? `${list.length} of ${users.length} people` : "Everyone in your organisation"}>
        <SearchBox value={query} onChange={setQuery} label="Search people" placeholder="Search name, email, company or city" />
      </PageHead>
      <div className="toolbar">
        <label className="select"><span>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
        </label>
        <button className={`btn btn-ghost ${favOnly ? "active" : ""}`} aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}>
          <Star size={16} fill={favOnly ? "currentColor" : "none"} /> Favorites only
        </button>
      </div>
      {loading && <Loading label="Loading people…" />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {users && list.length === 0 && (favOnly && !query
        ? <Empty title="No favorites yet">Tap the star on a person to save them here.</Empty>
        : <div className="status"><SearchX size={28} /><p>No one matches “{query}”. Try a different name or city.</p></div>)}
      {list.length > 0 && <div className="grid stagger">{list.map((u, i) => <UserCard key={u.id} user={u} index={i} />)}</div>}
    </>
  );
}
