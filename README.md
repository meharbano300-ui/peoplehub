# PeopleHub

PeopleHub is a team workspace for finding colleagues, following what they publish and keeping your own work organised. It is built with React 18, Vite, React Router, the Context API and lucide-react icons. All team data comes from the public [JSONPlaceholder](https://jsonplaceholder.typicode.com) REST API.

## Getting started
```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest + React Testing Library
npm run build    # production build in /dist
```

## Signing in
Enter a phone number that starts with `+254` followed by 9 digits (for example `+254712345678`). Any number in that format signs you in. Your session is kept in `localStorage`.

## What you can do
| Area | Page | Highlights |
| --- | --- | --- |
| Overview | Dashboard | Animated stats, task completion by person with trend arrows, items that need your attention, latest posts, companies ranking, recent activity |
| Directory | People | Search, sort, favorites filter, star to save. Each profile has Overview, Posts and Tasks tabs and an interactive map |
| | Companies | Company cards with completion rate vs the team average. Each company lists its members and locations |
| | Locations | People grouped by city with a link to the map |
| Content | Posts | Search, author filter, ordering, pagination, bookmarking |
| | Post page | Full post, author link, comments, and a form to add your own comment |
| | Saved posts | Everything you bookmarked |
| Workspace | My tasks | Add, complete and delete tasks with priority, filters and a progress bar |
| | Team tasks | All team tasks with status, person and text filters, linked to each person |
| | Favorites | The people you starred |
| Account | Settings | Display name, light or dark theme, clear saved data, log out |
| Global | Search bar | Searches people, companies and posts at once |

Every page handles loading, error (with a retry button) and empty states. The layout adapts to phones with a scrollable bottom navigation bar. Animations respect the "reduce motion" system setting.

## Data and storage
- People, posts, comments and tasks for the team are fetched from JSONPlaceholder and cached for the session.
- Your favorites, saved posts, tasks, comments, activity, theme and display name are stored in `localStorage` on your device, because JSONPlaceholder does not persist writes.

## Project structure
```
src/
  components/  Layout, Logo, Bits (shared UI), UserCard, PostCard, ProtectedRoute
  context/     AuthContext, AppContext
  hooks/       useFetch, useLocal
  pages/       Login, Dashboard, People, PersonDetail, Companies, CompanyDetail, Locations,
               Posts, PostDetail, Saved, Tasks, TeamTasks, Favorites, Search, Settings
  services/    api.js
  utils/       validate.js, stats.js, format.js
  __tests__/   unit tests
```

## Testing
Tests cover phone validation, the login flow, the task list and the statistics helpers. Vitest is used because it shares Jest's API and needs no extra Babel setup with Vite.

## Visual polish
A soft animated background (drifting colour orbs and floating particles), frosted-glass panels, gradient accents and a gold active-page marker give the app its look. The background animation is switched off automatically for people who prefer reduced motion.
