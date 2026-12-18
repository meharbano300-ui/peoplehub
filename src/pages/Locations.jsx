import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, MapPin, SearchX } from "lucide-react";
import { Avatar, ErrorState, Loading, PageHead, SearchBox, stagger } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getUsers } from "../services/api";
import { mapLink } from "../utils/format";

export default function Locations() {
  const { data: users, loading, error, retry } = useFetch(getUsers, []);
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") || "";
  if (loading) return <Loading label="Loading locations…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const cities = Object.values(users.reduce((acc, u) => {
    (acc[u.address.city] ??= { city: u.address.city, people: [] }).people.push(u);
    return acc;
  }, {})).sort((a, b) => a.city.localeCompare(b.city));
  const s = q.trim().toLowerCase();
  const list = cities.filter((c) => !s || c.city.toLowerCase().includes(s) || c.people.some((p) => p.name.toLowerCase().includes(s)));

  return (
    <>
      <PageHead title="Locations" sub={`${cities.length} cities where your people are based`}>
        <SearchBox value={q} onChange={(v) => setSp(v ? { q: v } : {})} label="Search locations" placeholder="Search by city or person" />
      </PageHead>
      {list.length === 0 ? <div className="status"><SearchX size={28} /><p>No location matches “{q}”.</p></div> : (
        <div className="grid stagger">
          {list.map((c, i) => {
            const first = c.people[0];
            return (
              <div key={c.city} className="card location" style={stagger(i)}>
                <h3><MapPin size={18} /> {c.city}</h3>
                <p className="muted">{first.address.street}, {first.address.zipcode}</p>
                <ul className="chips">
                  {c.people.map((p) => <li key={p.id}><Link to={`/people/${p.id}`} className="chip"><Avatar name={p.name} id={p.id} size="avatar-xs" />{p.name}</Link></li>)}
                </ul>
                <a className="more" href={mapLink(first.address.geo.lat, first.address.geo.lng)} target="_blank" rel="noreferrer">View on map <ExternalLink size={14} /></a>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
