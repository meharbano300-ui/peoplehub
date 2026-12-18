// The demo API (jsonplaceholder) returns Latin "lorem ipsum" text for posts, tasks and comments.
// This file rewrites that text into readable English, deterministically from each item's id,
// so the same post / task / comment always reads the same everywhere in the app.

const TOPICS = [
  "remote onboarding", "sprint planning", "customer feedback", "design systems", "team retrospectives",
  "hiring pipelines", "product roadmaps", "code reviews", "quarterly goals", "knowledge sharing",
  "meeting habits", "mentorship", "release checklists", "accessibility", "data dashboards",
  "time management", "cross-team handoffs", "documentation", "work-life balance", "customer support",
];
const FORMATS = [
  (t) => `How we improved ${t}`, (t) => `A practical guide to ${t}`, (t) => `What we learned from ${t}`,
  (t) => `Five lessons on ${t}`, (t) => `Rethinking ${t}`, (t) => `Getting started with ${t}`,
  (t) => `Why ${t} matters`, (t) => `Common mistakes in ${t}`, (t) => `Making ${t} simpler`, (t) => `The future of ${t}`,
];
const SENTENCES = [
  (t) => `Our team has spent the past few months looking closely at ${t}, and the results surprised us.`,
  (t) => `Good ${t} starts with a clear goal that everyone on the team understands.`,
  (t) => `We began by writing down how ${t} actually works today, not how we wished it worked.`,
  () => "Small, consistent changes turned out to matter far more than any big announcement.",
  () => "Everyone was asked for honest feedback, and the answers shaped our next steps.",
  (t) => `A simple checklist made ${t} easier to repeat and much easier to teach to new colleagues.`,
  () => "We measured progress every two weeks so that problems showed up early instead of late.",
  () => "Clear ownership removed a lot of the confusion that used to slow us down.",
  (t) => `If you are just starting with ${t}, pick one habit and practise it for a month.`,
  () => "Sharing what we learned in public helped other teams avoid the same mistakes.",
  () => "Most of the improvement came from listening carefully and acting on what we heard.",
  (t) => `We still have work to do on ${t}, but the direction is finally clear.`,
  () => "Documenting each decision saved us hours of repeated discussion later on.",
  () => "The biggest win was a calmer, more predictable week for everyone involved.",
];
const VERBS = [
  "Review", "Update", "Draft", "Schedule", "Prepare", "Send", "Organise", "Finalise", "Check", "Plan",
  "Write", "Confirm", "Share", "Test", "Archive", "Book", "Follow up on", "Clean up", "Approve", "Summarise",
];
const OBJECTS = [
  "the weekly team report", "the onboarding checklist", "the client proposal", "the budget spreadsheet", "the project timeline",
  "the design feedback", "the release notes", "the meeting agenda", "the support backlog", "the hiring plan",
];
const C_TITLES = [
  "Great point about the timeline", "This matches what we saw", "Helpful and easy to follow", "I would add one more step",
  "Thanks for sharing this", "We tried something similar", "A clear and honest summary", "Could you share an example?",
  "Exactly what our team needed", "Worth reading twice", "Nicely explained", "I agree with most of this",
  "This changed how I plan my week", "Good reminder for everyone", "Very practical advice", "Looking forward to part two",
  "Simple but effective", "We should discuss this at the next meeting", "Well written and balanced", "Bookmarking this for later",
];
const C_BODIES = [
  "This is very close to what we experienced on our own team last quarter.",
  "I like how clearly the steps are laid out, it makes them easy to try.",
  "Thanks for being open about what did not work as well as expected.",
  "We are going to test this approach in our next sprint and report back.",
  "It would be great to see a short example of this in a real project.",
  "The part about clear ownership really stood out to me.",
  "I shared this with my manager and she found it useful too.",
  "Small habits like these are easy to overlook but make a real difference.",
  "Would you recommend this for a team of five, or only for larger groups?",
  "A balanced and practical take, and I appreciate the honesty.",
  "This helped me explain the idea to a new colleague this morning.",
  "Please keep posting updates like this, they are really useful.",
];

const n = (v) => (Number.isFinite(Number(v)) ? Math.abs(Number(v)) : 0);

function localizePost(p) {
  const i = n(p.id) - 1 < 0 ? 0 : n(p.id) - 1;
  const topic = TOPICS[i % TOPICS.length];
  const title = FORMATS[Math.floor(i / TOPICS.length) % FORMATS.length](topic);
  p.title = title;
  p.body = Array.from({ length: 4 }, (_, k) => SENTENCES[(i * 3 + k * 5) % SENTENCES.length](topic)).join(" ");
}
function localizeTodo(t) {
  const i = n(t.id) - 1 < 0 ? 0 : n(t.id) - 1;
  t.title = `${VERBS[i % VERBS.length]} ${OBJECTS[Math.floor(i / VERBS.length) % OBJECTS.length]}`;
}
function localizeComment(c) {
  const i = n(c.id) - 1 < 0 ? 0 : n(c.id) - 1;
  c.name = C_TITLES[i % C_TITLES.length];
  c.body = `${C_BODIES[i % C_BODIES.length]} ${C_BODIES[(i * 5 + 3) % C_BODIES.length]}`;
}

export function toEnglish(data) {
  const list = Array.isArray(data) ? data : [data];
  list.forEach((x) => {
    if (!x || typeof x !== "object") return;
    if ("postId" in x && "body" in x) localizeComment(x);
    else if ("completed" in x && "title" in x) localizeTodo(x);
    else if ("userId" in x && "title" in x && "body" in x) localizePost(x);
  });
  return data;
}
