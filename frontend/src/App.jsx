import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/home"
import Dashboard from "./pages/dashboard"
import Exercises from "./pages/exercises"
import ExerciseDetail from "./pages/exercise-detail"
import Login from "./pages/login"
import Register from "./pages/register"
import Profile from "./pages/profile"
import RoutineForm from "./pages/routine-form"
import Settings from "./pages/settings"
import NotFound from "./pages/not-found"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exercises" element={<Exercises />} />
        <Route path="/exercises/:id" element={<ExerciseDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/routine-form" element={<RoutineForm />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}