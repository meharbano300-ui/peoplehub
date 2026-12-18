import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Building2, CheckSquare, Phone, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { validatePhone } from "../utils/validate";
import Logo from "../components/Logo";
import Ambient from "../components/Ambient";

const FEATURES = [
  [Search, "Find anyone fast", "Search people, companies and locations in one place."],
  [Building2, "See how teams are doing", "Compare task completion across companies."],
  [CheckSquare, "Stay on top of your work", "Keep your own task list and saved posts."],
];

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("+254");
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = (e) => {
    e.preventDefault();
    const problem = validatePhone(phone);
    if (problem) return setError(problem);
    login(phone.trim());
    navigate("/");
  };

  return (
    <main className="login">
      <section className="login-hero">
        <Link to="/login" className="brand"><Logo size={40} />PeopleHub</Link>
        <h1>Your whole team, one search away.</h1>
        <p>Find colleagues, follow what they publish, and keep your own work organised.</p>
        <ul className="features">
          {FEATURES.map(([Icon, title, text]) => (
            <li key={title}><span className="feat-icon"><Icon size={20} /></span><div><strong>{title}</strong><span>{text}</span></div></li>
          ))}
        </ul>
        <Ambient inside dark count={18} />
      </section>

      <section className="login-panel">
        <form className="login-form" onSubmit={submit} noValidate>
          <h2>Welcome back</h2>
          <p className="muted">Log in with your phone number to continue.</p>
          <label htmlFor="phone">Phone number</label>
          <div className={`input-wrap ${error ? "has-error" : ""}`}>
            <Phone size={18} />
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+254712345678" value={phone}
              onChange={(e) => { setPhone(e.target.value); setError(""); }} aria-invalid={Boolean(error)} aria-describedby="err" />
          </div>
          <p id="err" className="field-error" role="alert">{error && <><AlertCircle size={15} />{error}</>}</p>
          <button type="submit" className="btn btn-primary btn-block">Log in <ArrowRight size={18} /></button>
        </form>
        <Ambient inside count={12} />
      </section>
    </main>
  );
}
