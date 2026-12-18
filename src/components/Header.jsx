import { Link, useNavigate } from "react-router-dom";
import { LogOut, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { phone, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand"><span className="brand-mark"><Users size={18} /></span>Directory</Link>
        <div className="header-right">
          <span className="phone-chip">{phone}</span>
          <button className="btn btn-ghost" onClick={() => { logout(); navigate("/login"); }}>
            <LogOut size={16} /> Log out
          </button>
        </div>
      </div>
    </header>
  );
}
