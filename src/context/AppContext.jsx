import { createContext, useCallback, useContext, useEffect, useState } from "react";
import useLocal from "../hooks/useLocal";

const AppContext = createContext(null);
const starter = () => [
  "Complete your profile in Settings", "Star the teammates you work with most",
  "Save a post to read later", "Review progress on the Team tasks page",
].map((title, i) => ({ id: i + 1, title, completed: false, priority: i === 0 ? "high" : "medium", createdAt: Date.now() }));

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useLocal("ph_favorites", []);
  const [saved, setSaved] = useLocal("ph_saved", []);
  const [tasks, setTasks] = useLocal("ph_tasks_v2", null);
  const [comments, setComments] = useLocal("ph_comments", {});
  const [activity, setActivity] = useLocal("ph_activity", []);
  const [theme, setTheme] = useLocal("ph_theme", "light");
  const [name, setName] = useLocal("ph_name", "");
  const [toasts, setToasts] = useState([]);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { if (tasks === null) setTasks(starter()); }, [tasks, setTasks]);

  const toast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);
  const log = useCallback((text, to) => setActivity((a) => [{ id: Date.now() + Math.random(), text, to, at: Date.now() }, ...a].slice(0, 8)), [setActivity]);

  const toggleFavorite = (id, label) => {
    const has = favorites.includes(id);
    setFavorites(has ? favorites.filter((x) => x !== id) : [...favorites, id]);
    toast(has ? `${label} removed from favorites` : `${label} added to favorites`);
    log(has ? `Removed ${label} from favorites` : `Added ${label} to favorites`, `/people/${id}`);
  };
  const toggleSaved = (id, title) => {
    const has = saved.includes(id);
    setSaved(has ? saved.filter((x) => x !== id) : [...saved, id]);
    toast(has ? "Removed from saved posts" : "Post saved");
    if (!has) log(`Saved “${title.slice(0, 40)}”`, `/posts/${id}`);
  };
  const addComment = (postId, body, author) => {
    setComments({ ...comments, [postId]: [{ id: Date.now(), body, author, at: Date.now() }, ...(comments[postId] || [])] });
    toast("Comment posted");
    log("Commented on a post", `/posts/${postId}`);
  };
  const resetData = () => {
    setFavorites([]); setSaved([]); setTasks(starter()); setComments({}); setActivity([]);
    toast("Saved data cleared");
  };

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, saved, toggleSaved, tasks: tasks || [], setTasks, comments, addComment, activity, log, theme, setTheme, name, setName, toast, resetData }}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => <div key={t.id} className="toast">{t.message}</div>)}
      </div>
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
