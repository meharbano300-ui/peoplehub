import { useEffect, useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import PostCard from "../components/PostCard";
import { ErrorState, Loading, PageHead, Pager, SearchBox } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getPosts, getUsers } from "../services/api";

const PER_PAGE = 9;

export default function Posts() {
  const { data, loading, error, retry } = useFetch(() => Promise.all([getPosts(), getUsers()]), []);
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState("all");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [query, author, sort]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    const list = data[0].filter((p) => (author === "all" || p.userId === Number(author)) && (!q || p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)));
    return sort === "title" ? [...list].sort((a, b) => a.title.localeCompare(b.title)) : list;
  }, [data, query, author, sort]);

  if (loading) return <Loading label="Loading posts…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const users = Object.fromEntries(data[1].map((u) => [u.id, u]));
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <PageHead title="Posts" sub={`${filtered.length} ${filtered.length === 1 ? "post" : "posts"} from your team`}>
        <SearchBox value={query} onChange={setQuery} label="Search posts" placeholder="Search titles and content" />
      </PageHead>
      <div className="toolbar">
        <label className="select"><span>Author</span>
          <select value={author} onChange={(e) => setAuthor(e.target.value)}>
            <option value="all">All authors</option>
            {data[1].map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </label>
        <label className="select"><span>Order</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="default">Latest first</option><option value="title">Title A–Z</option></select>
        </label>
      </div>
      {slice.length === 0 ? <div className="status"><SearchX size={28} /><p>No posts match your search.</p></div> : (
        <div className="grid stagger" key={page + query + author + sort}>
          {(sort === "default" ? [...slice].reverse() : slice).map((p, i) => <PostCard key={p.id} post={p} author={users[p.userId]} index={i} />)}
        </div>
      )}
      <Pager page={page} pages={pages} onChange={setPage} />
    </>
  );
}
