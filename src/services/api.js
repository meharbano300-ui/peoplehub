import { toEnglish } from "./english";
const BASE_URL = "https://jsonplaceholder.typicode.com";
const cache = new Map();

async function request(path) {
  if (cache.has(path)) return cache.get(path);
  let res;
  try { res = await fetch(`${BASE_URL}${path}`); }
  catch { throw new Error("You appear to be offline. Check your connection and try again."); }
  if (!res.ok) throw new Error(`We couldn't load this right now (error ${res.status}). Please try again.`);
  const data = await res.json();
  toEnglish(data);
  cache.set(path, data);
  return data;
}

export const getUsers = () => request("/users");
export const getUser = (id) => request(`/users/${id}`);
export const getPosts = () => request("/posts");
export const getPost = (id) => request(`/posts/${id}`);
export const getComments = (postId) => request(`/posts/${postId}/comments`);
export const getUserPosts = (id) => request(`/users/${id}/posts`);
export const getUserTodos = (id) => request(`/users/${id}/todos`);
export const getTodos = () => request("/todos");
export const getAll = () => Promise.all([getUsers(), getPosts(), getTodos()]).then(([users, posts, todos]) => ({ users, posts, todos }));
