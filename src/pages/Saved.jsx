import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { Empty, ErrorState, Loading, PageHead } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getPosts, getUsers } from "../services/api";

export default function Saved() {
  const { saved } = useApp();
  const { data, loading, error, retry } = useFetch(() => Promise.all([getPosts(), getUsers()]), []);
  if (loading) return <Loading label="Loading saved posts…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  const users = Object.fromEntries(data[1].map((u) => [u.id, u]));
  const list = data[0].filter((p) => saved.includes(p.id));
  return (
    <>
      <PageHead title="Saved posts" sub={`${list.length} ${list.length === 1 ? "post" : "posts"} to read later`} />
      {list.length === 0 ? <Empty title="Nothing saved yet">Tap the bookmark on any post to keep it here. <Link to="/posts">Browse posts</Link></Empty>
        : <div className="grid stagger">{list.map((p, i) => <PostCard key={p.id} post={p} author={users[p.userId]} index={i} />)}</div>}
    </>
  );
}
