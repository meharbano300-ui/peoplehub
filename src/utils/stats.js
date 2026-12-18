export const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
export const completion = (todos) => pct(todos.filter((t) => t.completed).length, todos.length);
export const slug = (name) => encodeURIComponent(name);

export function buildCompanies(users, todos, posts) {
  const map = {};
  users.forEach((u) => {
    const c = (map[u.company.name] ??= { name: u.company.name, catchPhrase: u.company.catchPhrase, bs: u.company.bs, website: u.website, members: [] });
    c.members.push(u);
  });
  return Object.values(map).map((c) => {
    const ids = c.members.map((m) => m.id);
    const t = todos.filter((x) => ids.includes(x.userId));
    return { ...c, tasks: t.length, completion: completion(t), posts: posts.filter((p) => ids.includes(p.userId)).length };
  });
}
