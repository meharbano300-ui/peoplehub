import { Link } from "react-router-dom";
import { Building2, Mail, MapPin, Star } from "lucide-react";
import { Avatar, stagger } from "./Bits";
import { useApp } from "../context/AppContext";

export default function UserCard({ user, index = 0 }) {
  const { favorites, toggleFavorite } = useApp();
  const fav = favorites.includes(user.id);
  return (
    <div className="card" style={stagger(index)}>
      <Link to={`/people/${user.id}`} className="card-main">
        <Avatar name={user.name} id={user.id} />
        <div className="card-body">
          <h3>{user.name}</h3>
          <p className="muted">@{user.username}</p>
          <ul className="meta">
            <li><Mail size={15} />{user.email}</li>
            <li><Building2 size={15} />{user.company.name}</li>
            <li><MapPin size={15} />{user.address.city}</li>
          </ul>
        </div>
      </Link>
      <button className={`icon-btn star ${fav ? "on" : ""}`} aria-pressed={fav} aria-label={fav ? `Remove ${user.name} from favorites` : `Add ${user.name} to favorites`} onClick={() => toggleFavorite(user.id, user.name)}>
        <Star size={20} fill={fav ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
