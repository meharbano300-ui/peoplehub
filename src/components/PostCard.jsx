import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import { Avatar, cap, stagger } from "./Bits";
import { useApp } from "../context/AppContext";

export default function PostCard({ post, author, index = 0 }) {
  const { saved, toggleSaved } = useApp();
  const on = saved.includes(post.id);
  return (
    <div className="card post" style={stagger(index)}>
      <Link to={`/posts/${post.id}`} className="post-main"><h3>{cap(post.title)}</h3><p className="muted clamp">{post.body}</p></Link>
      <div className="post-foot">
        <Link to={`/people/${author.id}`} className="byline"><Avatar name={author.name} id={author.id} size="avatar-xs" />{author.name}</Link>
        <button className={`icon-btn bookmark ${on ? "on" : ""}`} aria-pressed={on} aria-label={on ? "Remove from saved posts" : "Save post"} onClick={() => toggleSaved(post.id, post.title)}>
          <Bookmark size={19} fill={on ? "currentColor" : "none"} />
        </button>
      </div>
    </div>
  );
}
