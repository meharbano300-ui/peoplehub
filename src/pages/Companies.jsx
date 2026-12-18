import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, SearchX, Users } from "lucide-react";
import { ErrorState, Loading, PageHead, SearchBox, TONES, Trend, cap, stagger } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getAll } from "../services/api";
import { buildCompanies, completion, slug } from "../utils/stats";

export default function Companies() {
  const { data, loading, error, retry } = useFetch(getAll, []);
  const [q, setQ] = useState("");
  if (loading) return <Loading label="Loading companies…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const team = completion(data.todos);
  const all = buildCompanies(data.users, data.todos, data.posts).sort((a, b) => a.name.localeCompare(b.name));
  const s = q.trim().toLowerCase();
  const list = all.filter((c) => !s || [c.name, c.catchPhrase, c.bs].some((f) => f.toLowerCase().includes(s)));

  return (
    <>
      <PageHead title="Companies" sub={`${all.length} companies · team average completion ${team}%`}>
        <SearchBox value={q} onChange={setQ} label="Search companies" placeholder="Search by company or focus" />
      </PageHead>
      {list.length === 0 ? <div className="status"><SearchX size={28} /><p>No company matches “{q}”.</p></div> : (
        <div className="grid stagger">
          {list.map((c, i) => (
            <Link key={c.name} to={`/companies/${slug(c.name)}`} className="card company" style={stagger(i)}>
              <span className={`logo-sq tone-${TONES[i % 5]}`}>{c.name[0]}</span>
              <div className="card-body">
                <h3>{c.name}</h3>
                <p className="muted clamp">{cap(c.catchPhrase)}</p>
                <ul className="meta inline">
                  <li><Users size={15} />{c.members.length}</li><li><FileText size={15} />{c.posts} posts</li>
                </ul>
                <div className="company-foot"><b>{c.completion}% done</b><Trend value={c.completion - team} unit=" pts" label="vs team" /></div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
