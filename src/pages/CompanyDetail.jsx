import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import UserCard from "../components/UserCard";
import { CountUp, ErrorState, Loading, TONES, Trend, cap } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getAll } from "../services/api";
import { buildCompanies, completion } from "../utils/stats";

export default function CompanyDetail() {
  const { name } = useParams();
  const { data, loading, error, retry } = useFetch(getAll, []);
  const back = <Link to="/companies" className="btn btn-ghost back"><ArrowLeft size={16} /> Back to companies</Link>;
  if (loading) return <>{back}<Loading label="Loading company…" /></>;
  if (error) return <>{back}<ErrorState message={error} onRetry={retry} /></>;

  const list = buildCompanies(data.users, data.todos, data.posts);
  const c = list.find((x) => x.name === name);
  if (!c) return <>{back}<ErrorState message="We couldn't find this company." /></>;
  const team = completion(data.todos);
  const cities = [...new Set(c.members.map((m) => m.address.city))];

  return (
    <>
      {back}
      <section className="panel company-hero">
        <span className={`logo-sq lg tone-${TONES[list.indexOf(c) % 5]}`}>{c.name[0]}</span>
        <div className="grow">
          <h1>{c.name}</h1>
          <p>{cap(c.catchPhrase)}</p>
          <p className="muted">{cap(c.bs)}</p>
          <a href={`https://${c.website}`} target="_blank" rel="noreferrer" className="more">{c.website} <ExternalLink size={14} /></a>
        </div>
      </section>
      <div className="stats">
        <div className="stat"><div><strong><CountUp value={c.members.length} /></strong><span className="stat-label">Team members</span></div></div>
        <div className="stat"><div><strong><CountUp value={c.posts} /></strong><span className="stat-label">Posts published</span></div></div>
        <div className="stat"><div><strong><CountUp value={c.completion} suffix="%" /></strong><span className="stat-label">Tasks completed</span><div className="stat-foot"><Trend value={c.completion - team} unit=" pts" label="vs team" /></div></div></div>
        <div className="stat"><div><strong><CountUp value={cities.length} /></strong><span className="stat-label">{cities.length === 1 ? "Location" : "Locations"}</span><div className="stat-foot"><Link to={`/locations?q=${encodeURIComponent(cities[0])}`} className="small">{cities.join(", ")}</Link></div></div></div>
      </div>
      <h2 className="section-title">Team members</h2>
      <div className="grid stagger">{c.members.map((u, i) => <UserCard key={u.id} user={u} index={i} />)}</div>
    </>
  );
}
