import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, Building2, Globe, Mail, MapPin, Phone } from "lucide-react";
import Header from "../components/Header";
import { initials } from "../components/UserCard";
import { ErrorState, Loading } from "../components/Status";
import { getUser } from "../services/api";

const Row = ({ icon: Icon, label, children }) => (
  <div className="row"><span className="row-icon"><Icon size={18} /></span><div><dt>{label}</dt><dd>{children}</dd></div></div>
);

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const load = () => {
    setStatus("loading");
    getUser(id)
      .then((data) => { if (!data?.id) throw new Error("User not found."); setUser(data); setStatus("ready"); })
      .catch((e) => { setError(e.message); setStatus("error"); });
  };
  useEffect(load, [id]);

  return (
    <>
      <Header />
      <main className="container page narrow">
        <Link to="/" className="btn btn-ghost back"><ArrowLeft size={16} /> Back to directory</Link>
        {status === "loading" && <Loading label="Loading profile…" />}
        {status === "error" && <ErrorState message={error} onRetry={load} />}
        {status === "ready" && (
          <article className="profile">
            <div className="profile-top">
              <div className="avatar avatar-lg">{initials(user.name)}</div>
              <div><h1>{user.name}</h1><p className="muted">@{user.username} · {user.company.name}</p></div>
            </div>
            <dl className="profile-grid">
              <Row icon={Mail} label="Email"><a href={`mailto:${user.email}`}>{user.email}</a></Row>
              <Row icon={Phone} label="Phone">{user.phone}</Row>
              <Row icon={Globe} label="Website"><a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></Row>
              <Row icon={MapPin} label="Address">{user.address.suite}, {user.address.street}<br />{user.address.city} {user.address.zipcode}</Row>
              <Row icon={Building2} label="Company">{user.company.name}</Row>
              <Row icon={Briefcase} label="Focus">{user.company.catchPhrase}</Row>
            </dl>
          </article>
        )}
      </main>
    </>
  );
}
