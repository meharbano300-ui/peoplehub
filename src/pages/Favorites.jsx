import { Link } from "react-router-dom";
import UserCard from "../components/UserCard";
import { Empty, ErrorState, Loading, PageHead } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getUsers } from "../services/api";

export default function Favorites() {
  const { favorites } = useApp();
  const { data: users, loading, error, retry } = useFetch(getUsers, []);
  if (loading) return <Loading label="Loading favorites…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  const list = users.filter((u) => favorites.includes(u.id));
  return (
    <>
      <PageHead title="Favorites" sub={`${list.length} ${list.length === 1 ? "person" : "people"} you work with most`} />
      {list.length === 0 ? <Empty title="No favorites yet">Star people you contact often to reach them quickly. <Link to="/people">Browse people</Link></Empty>
        : <div className="grid stagger">{list.map((u, i) => <UserCard key={u.id} user={u} index={i} />)}</div>}
    </>
  );
}
