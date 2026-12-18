import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Moon, Sun, Trash2 } from "lucide-react";
import { PageHead } from "../components/Bits";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { name, setName, theme, setTheme, toast, resetData } = useApp();
  const { phone, logout } = useAuth();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(name);

  return (
    <div className="narrow">
      <PageHead title="Settings" sub="Manage your profile and how PeopleHub looks." />
      <section className="panel">
        <h2 className="panel-title">Profile</h2>
        <form className="stack" onSubmit={(e) => { e.preventDefault(); setName(draft.trim()); toast("Profile saved"); }}>
          <label htmlFor="dn">Display name</label>
          <input id="dn" className="field" value={draft} maxLength={40} placeholder="e.g. Ayesha Khan" onChange={(e) => setDraft(e.target.value)} />
          <label htmlFor="ph">Phone number</label>
          <input id="ph" className="field" value={phone} disabled />
          <button className="btn btn-primary fit" type="submit">Save changes</button>
        </form>
      </section>
      <section className="panel">
        <h2 className="panel-title">Appearance</h2>
        <div className="seg" role="group" aria-label="Theme">
          <button className={theme === "light" ? "on" : ""} aria-pressed={theme === "light"} onClick={() => setTheme("light")}><Sun size={16} /> Light</button>
          <button className={theme === "dark" ? "on" : ""} aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}><Moon size={16} /> Dark</button>
        </div>
      </section>
      <section className="panel">
        <h2 className="panel-title">Account</h2>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={resetData}><Trash2 size={16} /> Clear favorites and tasks</button>
          <button className="btn btn-danger" onClick={() => { logout(); navigate("/login"); }}><LogOut size={16} /> Log out</button>
        </div>
      </section>
    </div>
  );
}
