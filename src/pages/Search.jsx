import { Link, useSearchParams } from "react-router-dom";
import { Building2, FileText, SearchX, Users } from "lucide-react";
import { Avatar, ErrorState, Loading, PageHead, TONES, cap } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getAll } from "../services/api";
import { buildCompanies, slug } from "../utils/stats";

export default function Search() {
  const [sp] = useSearchParams();
  const q = (sp.get("q") || "").trim();
  const { data, loading, error, retry } = useFetch(getAll, []);
  if (loading) return <Loading label="Searching…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const s = q.toLowerCase();
  const byId = Object.fromEntries(data.users.map((u) => [u.id, u]));
  const people = s ? data.users.filter((u) => [u.name, u.username, u.email, u.address.city].some((f) => f.toLowerCase().includes(s))) : [];
  const companies = s ? buildCompanies(data.users, data.todos, data.posts).filter((c) => [c.name, c.catchPhrase, c.bs].some((f) => f.toLowerCase().includes(s))) : [];
  const posts = s ? data.posts.filter((p) => p.title.toLowerCase().includes(s) || p.body.toLowerCase().includes(s)) : [];
  const total = people.length + companies.length + posts.length;

  return (
    <>
      <PageHead title={q ? `Results for “${q}”` : "Search"} sub={q ? `${total} ${total === 1 ? "result" : "results"}` : "Type a name, company or topic in the search bar above."} />
      {q && total === 0 && <div className="status"><SearchX size={28} /><p>Nothing matches “{q}”. Check the spelling or try a shorter word.</p></div>}
      {people.length > 0 && (
        <section className="panel"><h2 className="panel-title"><Users size={16} /> People ({people.length})</h2>
          <ul className="list">{people.map((u) => <li key={u.id}><Link to={`/people/${u.id}`} className="row-gap"><Avatar name={u.name} id={u.id} size="avatar-sm" /><span><strong>{u.name}</strong><span className="muted"> · {u.company.name}, {u.address.city}</span></span></Link></li>)}</ul></section>
      )}
      {companies.length > 0 && (
        <section className="panel"><h2 className="panel-title"><Building2 size={16} /> Companies ({companies.length})</h2>
          <ul className="list">{companies.map((c, i) => <li key={c.name}><Link to={`/companies/${slug(c.name)}`} className="row-gap"><span className={`logo-sq sm tone-${TONES[i % 5]}`}>{c.name[0]}</span><span><strong>{c.name}</strong><span className="muted"> · {cap(c.catchPhrase)}</span></span></Link></li>)}</ul></section>
      )}
      {posts.length > 0 && (
        <section className="panel"><h2 className="panel-title"><FileText size={16} /> Posts ({posts.length})</h2>
          <ul className="list">{posts.slice(0, 12).map((p) => <li key={p.id}><Link to={`/posts/${p.id}`}><strong>{cap(p.title)}</strong><span className="muted">by {byId[p.userId].name}</span></Link></li>)}</ul>
          {posts.length > 12 && <p className="muted foot-note">Showing the first 12 of {posts.length} posts. Narrow your search to see fewer.</p>}</section>
      )}
    </>
  );
}
