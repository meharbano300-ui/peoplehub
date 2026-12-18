import { Link } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, CheckSquare, FileText, ListTodo, Users } from "lucide-react";
import { Avatar, CountUp, ErrorState, Loading, PageHead, Trend, cap } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getAll } from "../services/api";
import { buildCompanies, completion, pct, slug } from "../utils/stats";
import { timeAgo } from "../utils/format";

function Stat({ to, icon: Icon, label, value, suffix, tone, children }) {
  return (
    <Link to={to} className="stat">
      <span className={`stat-icon ${tone}`}><Icon size={22} /></span>
      <div><strong><CountUp value={value} suffix={suffix} /></strong><span className="stat-label">{label}</span><div className="stat-foot">{children}</div></div>
    </Link>
  );
}

const ORDER = { high: 0, medium: 1, low: 2 };

export default function Dashboard() {
  const { tasks, activity, name } = useApp();
  const { data, loading, error, retry } = useFetch(getAll, []);
  if (loading) return <Loading label="Loading your workspace…" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const { users, posts, todos } = data;
  const byId = Object.fromEntries(users.map((u) => [u.id, u]));
  const team = completion(todos);
  const companies = buildCompanies(users, todos, posts).sort((a, b) => b.completion - a.completion);
  const perUser = users.map((u) => ({ u, pct: completion(todos.filter((t) => t.userId === u.id)) })).sort((a, b) => b.pct - a.pct);
  const open = tasks.filter((t) => !t.completed).sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
  const today = new Date().toDateString();
  const doneToday = tasks.filter((t) => t.completedAt && new Date(t.completedAt).toDateString() === today).length;
  const mine = pct(tasks.filter((t) => t.completed).length, tasks.length);
  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <>
      <PageHead title={name ? `Welcome back, ${name.split(" ")[0]}` : "Team overview"} sub={`${date} · ${open.length} ${open.length === 1 ? "task needs" : "tasks need"} your attention`} />

      <div className="stats stagger">
        <Stat to="/people" icon={Users} label="People" value={users.length} tone="blue"><span className="trend flat">in {companies.length} companies</span></Stat>
        <Stat to="/posts" icon={FileText} label="Posts published" value={posts.length} tone="violet"><span className="trend flat">{Math.round(posts.length / users.length)} per person</span></Stat>
        <Stat to="/team-tasks" icon={CheckCircle2} label="Team completion" value={team} suffix="%" tone="teal">
          {tasks.length ? <Trend value={mine - team} unit=" pts" label="you vs team" /> : <span className="trend flat">across {todos.length} tasks</span>}
        </Stat>
        <Stat to="/tasks" icon={ListTodo} label="Your open tasks" value={open.length} tone="amber"><Trend value={doneToday} label="done today" /></Stat>
      </div>

      <div className="two-col">
        <section className="panel">
          <h2 className="panel-title">Task completion by person</h2>
          <ul className="bars">
            {perUser.map(({ u, pct: p }) => (
              <li key={u.id}>
                <Link to={`/people/${u.id}`}>{u.name}</Link>
                <div className="bar" role="img" aria-label={`${p}% complete`}><span style={{ width: `${p}%` }} /></div>
                <b>{p}%</b>
                <Trend value={p - team} />
              </li>
            ))}
          </ul>
          <p className="muted foot-note">Arrows compare each person with the team average of {team}%.</p>
        </section>

        <div>
          <section className="panel">
            <h2 className="panel-title">Needs your attention</h2>
            {open.length === 0 ? <p className="muted">You’re all caught up. Add a task from My tasks.</p> : (
              <ul className="list">
                {open.slice(0, 4).map((t) => <li key={t.id}><Link to="/tasks"><span className="row-between"><strong>{t.title}</strong><span className={`pri ${t.priority}`}>{cap(t.priority)}</span></span></Link></li>)}
              </ul>
            )}
            <Link to="/tasks" className="more">Open my tasks <ArrowRight size={14} /></Link>
          </section>
          <section className="panel">
            <h2 className="panel-title">Latest posts</h2>
            <ul className="list">
              {posts.slice(0, 2).map((p) => <li key={p.id}><Link to={`/posts/${p.id}`}><strong>{cap(p.title)}</strong><span className="muted">by {byId[p.userId].name}</span></Link></li>)}
            </ul>
            <Link to="/posts" className="more">Browse all posts <ArrowRight size={14} /></Link>
          </section>
        </div>
      </div>

      <div className="two-col even">
        <section className="panel">
          <h2 className="panel-title">Companies by task completion</h2>
          <ul className="list">
            {companies.slice(0, 5).map((c) => (
              <li key={c.name}><Link to={`/companies/${slug(c.name)}`} className="row-between"><span><strong>{c.name}</strong><span className="muted"> · {c.members.length} {c.members.length === 1 ? "person" : "people"}</span></span><span className="row-gap"><b>{c.completion}%</b><Trend value={c.completion - team} /></span></Link></li>
            ))}
          </ul>
          <Link to="/companies" className="more">All companies <ArrowRight size={14} /></Link>
        </section>
        <section className="panel">
          <h2 className="panel-title">Your recent activity</h2>
          {activity.length === 0 ? <p className="muted">Star a person, save a post or finish a task and it will show up here.</p> : (
            <ul className="list">
              {activity.slice(0, 5).map((a) => <li key={a.id}><Link to={a.to} className="row-between"><span>{a.text}</span><span className="muted small">{timeAgo(a.at)}</span></Link></li>)}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
