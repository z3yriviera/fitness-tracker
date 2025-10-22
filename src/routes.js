import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Nutrition from "./pages/Nutrition";
import Progress from "./pages/Progress";
import Blog from "./pages/Blog";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Community from "./pages/Community";
import MealPlanner from "./pages/MealPlanner";
import PlannerCalendar from "./pages/PlannerCalendar";
import Timer from "./pages/Timer";
import BodyMetrics from "./pages/BodyMetrics";
import Achievements from "./pages/Achievements";
import { AuthContext } from "./context/AuthContext";

const AppRoutes = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/workouts" element={<Workouts />} />
      <Route path="/nutrition" element={<Nutrition />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/community" element={<Community />} />
      <Route path="/meal-planner" element={<MealPlanner />} />
      <Route path="/calendar" element={<PlannerCalendar />} />
      <Route path="/timer" element={<Timer />} />
      <Route path="/metrics" element={<BodyMetrics />} />
      <Route path="/achievements" element={<Achievements />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
