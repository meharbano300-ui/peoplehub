import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Circle, SearchX } from "lucide-react";
import { Avatar, CountUp, ErrorState, Loading, PageHead, Pager, SearchBox, cap } from "../components/Bits";
import useFetch from "../hooks/useFetch";
import { getAll } from "../services/api";
import { completion } from "../utils/stats";

const PER_PAGE = 15;

export default function TeamTasks() {
  const { data, loading, error, retry } = useFetch(getAll, []);
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const status = sp.get("status") || "all", person = sp.get("person") || "all";
  const set = (k, v) => { const n = new URLSearchParams(sp); v === "all" ? n.delete(k) : n.set(k, v); setSp(n); setPage(1); };

  if (loading) return <Loading label="Loading team tasks…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const users = Object.fromEntries(data.users.map((u) => [u.id, u]));
  const scoped = data.todos.filter((t) => person === "all" || t.userId === Number(person));
  const done = scoped.filter((t) => t.completed).length;
  const s = q.trim().toLowerCase();
  const list = scoped.filter((t) => (status === "all" || (status === "done" ? t.completed : !t.completed)) && (!s || t.title.toLowerCase().includes(s)));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const rows = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const counts = { all: scoped.length, active: scoped.length - done, done };

  return (
    <>
      <PageHead title="Team tasks" sub={`${completion(scoped)}% of ${scoped.length} tasks completed${person !== "all" ? ` by ${users[person]?.name}` : ""}`}>
        <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search tasks" placeholder="Search tasks" />
      </PageHead>
      <div className="stats slim">
        <div className="stat"><div><strong><CountUp value={scoped.length} /></strong><span className="stat-label">Total tasks</span></div></div>
        <div className="stat"><div><strong><CountUp value={done} /></strong><span className="stat-label">Completed</span></div></div>
        <div className="stat"><div><strong><CountUp value={scoped.length - done} /></strong><span className="stat-label">Still open</span></div></div>
      </div>
      <div className="toolbar">
        <div className="seg flush" role="group" aria-label="Filter by status">
          {[["all", "All"], ["active", "Open"], ["done", "Completed"]].map(([k, l]) => <button key={k} className={status === k ? "on" : ""} aria-pressed={status === k} onClick={() => set("status", k)}>{l} ({counts[k]})</button>)}
        </div>
        <label className="select"><span>Person</span>
          <select value={person} onChange={(e) => set("person", e.target.value)}><option value="all">Everyone</option>{data.users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
        </label>
      </div>
      {rows.length === 0 ? <div className="status"><SearchX size={28} /><p>No tasks match these filters.</p></div> : (
        <ul className="tasks team">
          {rows.map((t) => (
            <li key={t.id} className="task">
              {t.completed ? <CheckCircle2 size={20} className="ok" /> : <Circle size={20} className="muted" />}
              <span className={`grow ${t.completed ? "done" : ""}`}>{cap(t.title)}</span>
              <Link to={`/people/${t.userId}`} className="byline"><Avatar name={users[t.userId].name} id={t.userId} size="avatar-xs" />{users[t.userId].name}</Link>
            </li>
          ))}
        </ul>
      )}
      <Pager page={page} pages={pages} onChange={setPage} />
    </>
  );
}
