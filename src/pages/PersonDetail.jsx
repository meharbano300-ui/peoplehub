import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, Building2, CheckCircle2, Circle, ExternalLink, Globe, Mail, MapPin, Phone, Star } from "lucide-react";
import { Avatar, CountUp, Empty, ErrorState, Loading, Trend, cap } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getTodos, getUser, getUserPosts, getUserTodos } from "../services/api";
import { completion, slug } from "../utils/stats";
import { mapEmbed, mapLink } from "../utils/format";

const Row = ({ icon: Icon, label, children }) => (
  <div className="row"><span className="row-icon"><Icon size={18} /></span><div><dt>{label}</dt><dd>{children}</dd></div></div>
);

export default function PersonDetail() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useApp();
  const [tab, setTab] = useState("overview");
  const { data, loading, error, retry } = useFetch(() => Promise.all([getUser(id), getUserPosts(id), getUserTodos(id), getTodos()]).then(([u, p, t, all]) => {
    if (!u?.id) throw new Error("We couldn't find this person.");
    return { u, p, t, team: completion(all) };
  }), [id]);

  const back = <Link to="/people" className="btn btn-ghost back"><ArrowLeft size={16} /> Back to people</Link>;
  if (loading) return <>{back}<Loading label="Loading profile…" /></>;
  if (error) return <>{back}<ErrorState message={error} onRetry={retry} /></>;

  const { u, p, t, team } = data;
  const fav = favorites.includes(u.id);
  const mine = completion(t);
  const { lat, lng } = u.address.geo;
  const tabs = [["overview", "Overview"], ["posts", `Posts (${p.length})`], ["tasks", `Tasks (${t.filter((x) => x.completed).length}/${t.length})`]];

  return (
    <div className="narrow">
      {back}
      <article className="profile">
        <div className="profile-top">
          <Avatar name={u.name} id={u.id} size="avatar-lg" />
          <div className="grow"><h1>{u.name}</h1><p className="muted">@{u.username} · <Link to={`/companies/${slug(u.company.name)}`} className="on-dark">{u.company.name}</Link></p></div>
          <button className={`btn ${fav ? "btn-amber" : "btn-light"}`} aria-pressed={fav} onClick={() => toggleFavorite(u.id, u.name)}>
            <Star size={16} fill={fav ? "currentColor" : "none"} /> {fav ? "Favorited" : "Add to favorites"}
          </button>
        </div>
        <div className="tabs" role="tablist">
          {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "tab on" : "tab"} onClick={() => setTab(k)}>{l}</button>)}
        </div>

        {tab === "overview" && (
          <>
            <div className="mini-stats">
              <div><strong><CountUp value={p.length} /></strong><span>Posts</span></div>
              <div><strong><CountUp value={mine} suffix="%" /></strong><span>Tasks completed</span><Trend value={mine - team} unit=" pts" label="vs team" /></div>
              <div><strong><CountUp value={t.length} /></strong><span>Tasks assigned</span></div>
            </div>
            <dl className="profile-grid">
              <Row icon={Mail} label="Email"><a href={`mailto:${u.email}`}>{u.email}</a></Row>
              <Row icon={Phone} label="Phone"><a href={`tel:${u.phone.split(" x")[0].replace(/[^+\d]/g, "")}`}>{u.phone}</a></Row>
              <Row icon={Globe} label="Website"><a href={`https://${u.website}`} target="_blank" rel="noreferrer">{u.website}</a></Row>
              <Row icon={Building2} label="Company"><Link to={`/companies/${slug(u.company.name)}`}>{u.company.name}</Link></Row>
              <Row icon={MapPin} label="Address">{u.address.suite}, {u.address.street}<br /><Link to={`/locations?q=${encodeURIComponent(u.address.city)}`}>{u.address.city}</Link> {u.address.zipcode}</Row>
              <Row icon={Briefcase} label="Focus">{cap(u.company.catchPhrase)}</Row>
            </dl>
            <div className="map-box">
              <iframe title={`Map showing ${u.address.city}`} loading="lazy" src={mapEmbed(lat, lng)} />
              <a href={mapLink(lat, lng)} target="_blank" rel="noreferrer" className="more">Open larger map <ExternalLink size={14} /></a>
            </div>
          </>
        )}
        {tab === "posts" && (p.length ? <ul className="list pad">{p.map((x) => <li key={x.id}><Link to={`/posts/${x.id}`}><strong>{cap(x.title)}</strong><span className="muted clamp">{x.body}</span></Link></li>)}</ul> : <Empty title="No posts yet" />)}
        {tab === "tasks" && (t.length ? <ul className="list pad">{t.map((x) => <li key={x.id} className="todo-ro">{x.completed ? <CheckCircle2 size={20} className="ok" /> : <Circle size={20} />}<span className={x.completed ? "done" : ""}>{cap(x.title)}</span></li>)}</ul> : <Empty title="No tasks assigned" />)}
      </article>
    </div>
  );
}
