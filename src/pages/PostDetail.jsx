import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Bookmark, MessageSquare } from "lucide-react";
import { Avatar, ErrorState, Loading, cap } from "../components/Bits";
import { useApp } from "../context/AppContext";
import useFetch from "../hooks/useFetch";
import { getComments, getPost, getUser } from "../services/api";
import { nameFromEmail, timeAgo } from "../utils/format";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { saved, toggleSaved, comments: mine, addComment, name } = useApp();
  const [text, setText] = useState("");
  const { data, loading, error, retry } = useFetch(async () => {
    const post = await getPost(id);
    if (!post?.id) throw new Error("We couldn't find this post.");
    const [author, comments] = await Promise.all([getUser(post.userId), getComments(id)]);
    return { post, author, comments };
  }, [id]);

  const back = <button className="btn btn-ghost back" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>;
  if (loading) return <>{back}<Loading label="Loading post…" /></>;
  if (error) return <>{back}<ErrorState message={error} onRetry={retry} /></>;

  const { post, author, comments } = data;
  const on = saved.includes(post.id);
  const own = mine[post.id] || [];
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(post.id, text.trim(), name || "You");
    setText("");
  };

  return (
    <div className="narrow">
      {back}
      <article className="panel article">
        <div className="row-between top">
          <Link to={`/people/${author.id}`} className="author"><Avatar name={author.name} id={author.id} size="avatar-sm" />{author.name}<span className="muted">· {author.company.name}</span></Link>
          <button className={`btn ${on ? "active" : ""} btn-ghost`} aria-pressed={on} onClick={() => toggleSaved(post.id, post.title)}><Bookmark size={16} fill={on ? "currentColor" : "none"} /> {on ? "Saved" : "Save post"}</button>
        </div>
        <h1>{cap(post.title)}</h1>
        <p className="body-text">{cap(post.body.replace(/\n/g, " "))}.</p>
      </article>

      <h2 className="section-title"><MessageSquare size={20} /> {comments.length + own.length} comments</h2>
      <form className="panel comment-form" onSubmit={submit}>
        <label htmlFor="cm" className="sr">Add a comment</label>
        <textarea id="cm" rows={3} placeholder="Share your thoughts…" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary fit" type="submit" disabled={!text.trim()}>Post comment</button>
      </form>
      <ul className="comments">
        {own.map((c) => (
          <li key={c.id} className="panel mine">
            <div className="comment-head"><Avatar name={c.author} id={2} size="avatar-sm" /><div><strong>{c.author}</strong><span className="muted">{timeAgo(c.at)}</span></div></div>
            <p>{c.body}</p>
          </li>
        ))}
        {comments.map((c) => (
          <li key={c.id} className="panel">
            <div className="comment-head"><Avatar name={nameFromEmail(c.email)} id={c.id} size="avatar-sm" /><div><strong>{nameFromEmail(c.email)}</strong><span className="muted">{c.email}</span></div></div>
            <p>{cap(c.body)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
