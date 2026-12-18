import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import People from "./pages/People";
import PersonDetail from "./pages/PersonDetail";
import Companies from "./pages/Companies";
import CompanyDetail from "./pages/CompanyDetail";
import Locations from "./pages/Locations";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Saved from "./pages/Saved";
import Tasks from "./pages/Tasks";
import TeamTasks from "./pages/TeamTasks";
import Favorites from "./pages/Favorites";
import Search from "./pages/Search";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/people" element={<People />} />
        <Route path="/people/:id" element={<PersonDetail />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:name" element={<CompanyDetail />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/team-tasks" element={<TeamTasks />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/search" element={<Search />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
