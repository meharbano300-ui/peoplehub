import { useState } from "react";
import { ListChecks, Plus, Trash2 } from "lucide-react";
import { CountUp, Empty, PageHead, cap } from "../components/Bits";
import { useApp } from "../context/AppContext";
import { timeAgo } from "../utils/format";

export default function Tasks() {
  const { tasks, setTasks, toast, log } = useApp();
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");

  const add = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTasks([{ id: Date.now(), title, completed: false, priority, createdAt: Date.now() }, ...tasks]);
    setText(""); toast("Task added"); log(`Added task “${title.slice(0, 40)}”`, "/tasks");
  };
  const toggle = (t) => {
    setTasks(tasks.map((x) => (x.id === t.id ? { ...x, completed: !x.completed, completedAt: x.completed ? null : Date.now() } : x)));
    if (!t.completed) log(`Completed “${t.title.slice(0, 40)}”`, "/tasks");
  };
  const remove = (id) => { setTasks(tasks.filter((t) => t.id !== id)); toast("Task deleted"); };

  const done = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? Math.round((100 * done) / tasks.length) : 0;
  const counts = { all: tasks.length, active: tasks.length - done, done };
  const shown = tasks.filter((t) => filter === "all" || (filter === "done" ? t.completed : !t.completed));

  return (
    <div className="narrow">
      <PageHead title="My tasks" sub={`${done} of ${tasks.length} completed`} />
      <div className="progress-row"><div className="progress" role="img" aria-label={`${pct}% complete`}><span style={{ width: `${pct}%` }} /></div><b><CountUp value={pct} suffix="%" /></b></div>

      <form className="add-task" onSubmit={add}>
        <input aria-label="New task" placeholder="What needs to be done?" value={text} onChange={(e) => setText(e.target.value)} />
        <select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select>
        <button type="submit" className="btn btn-primary"><Plus size={18} /> Add task</button>
      </form>

      <div className="seg" role="group" aria-label="Filter tasks">
        {[["all", "All"], ["active", "Active"], ["done", "Completed"]].map(([k, l]) => <button key={k} className={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l} ({counts[k]})</button>)}
      </div>

      {shown.length === 0 ? <Empty title={tasks.length ? "Nothing here" : "No tasks yet"}>{tasks.length ? "Try another filter." : "Add your first task above."}</Empty> : (
        <ul className="tasks">
          {shown.map((t) => (
            <li key={t.id} className={t.completed ? "task done" : "task"}>
              <input type="checkbox" id={`t${t.id}`} checked={t.completed} onChange={() => toggle(t)} aria-label={`Mark “${t.title}” as ${t.completed ? "not done" : "done"}`} />
              <label htmlFor={`t${t.id}`}>{t.title}<small>{t.completed && t.completedAt ? `Completed ${timeAgo(t.completedAt)}` : `Added ${timeAgo(t.createdAt)}`}</small></label>
              <span className={`pri ${t.priority}`}>{cap(t.priority)}</span>
              <button className="icon-btn" aria-label={`Delete “${t.title}”`} onClick={() => remove(t.id)}><Trash2 size={18} /></button>
            </li>
          ))}
        </ul>
      )}
      {done > 0 && <button className="link-btn clear" onClick={() => { setTasks(tasks.filter((t) => !t.completed)); toast("Completed tasks cleared"); }}><ListChecks size={14} /> Clear completed</button>}
    </div>
  );
}
