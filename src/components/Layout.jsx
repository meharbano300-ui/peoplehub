import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Bookmark, Building2, CheckSquare, FileText, LayoutDashboard, ListChecks, LogOut, MapPin, Moon, Search, Settings, Star, Sun, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useApp } from "../context/AppContext";
import Logo from "./Logo";
import Ambient from "./Ambient";
import Fx from "./Fx";
import { Avatar } from "./Bits";

const GROUPS = [
  ["Overview", [["/", "Dashboard", LayoutDashboard]]],
  ["Directory", [["/people", "People", Users], ["/companies", "Companies", Building2], ["/locations", "Locations", MapPin]]],
  ["Content", [["/posts", "Posts", FileText], ["/saved", "Saved posts", Bookmark]]],
  ["Workspace", [["/tasks", "My tasks", CheckSquare], ["/team-tasks", "Team tasks", ListChecks], ["/favorites", "Favorites", Star]]],
  ["Account", [["/settings", "Settings", Settings]]],
];

export default function Layout() {
  const { phone, logout } = useAuth();
  const { name, favorites, saved, tasks, theme, setTheme } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [q, setQ] = useState("");
  const badges = { "/favorites": favorites.length, "/saved": saved.length, "/tasks": tasks.filter((t) => !t.completed).length };

  return (
    <>
    <Ambient />
    <Fx />
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand"><Logo />PeopleHub</Link>
        <nav aria-label="Main">
          {GROUPS.map(([group, items]) => (
            <div key={group} className="nav-group">
              <span className="nav-label">{group}</span>
              {items.map(([to, label, Icon]) => (
                <NavLink key={to} to={to} end={to === "/"} className="nav-link">
                  <Icon size={19} /><span>{label}</span>{badges[to] > 0 && <b className="badge">{badges[to]}</b>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="me">
          <Avatar name={name || "My Account"} size="avatar-sm" />
          <div className="me-text"><strong>{name || "My account"}</strong><span>{phone}</span></div>
          <button className="icon-btn" aria-label="Log out" onClick={() => { logout(); navigate("/login"); }}><LogOut size={18} /></button>
        </div>
      </aside>
      <main className="content">
        <div className="topbar">
          <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`); }}>
            <Search size={18} />
            <input aria-label="Search PeopleHub" placeholder="Search people, companies and posts" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
          <button className="icon-btn round" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
        <div key={pathname} className="page-anim"><Outlet /></div>
      </main>
    </div>
    </>
  );
}
