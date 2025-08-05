import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

const Dashboard = lazy(() => import('../pages/Dashboard'));
const Login = lazy(() => import('../pages/Login'));
const Certificates = lazy(() => import('../pages/Certificates'));
const TrainingCourses = lazy(() => import('../pages/TrainingCourses'));
const Simulations = lazy(() => import('../pages/Simulations'));
const ChallengeCenter = lazy(() => import('../pages/ChallengeCenter'));
const CyberNewsFeed = lazy(() => import('../pages/CyberNewsFeed'));
const Leaderboard = lazy(() => import('../pages/Leaderboard'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));
const Trainees = lazy(() => import('../pages/Trainees'));
const SmartAnalytics = lazy(() => import('../pages/SmartAnalytics'));

const RoleGuard = ({ allow = [], children }) => {
  const role = localStorage.getItem('role') || 'trainee';
  return allow.includes(role) ? children : <Navigate to="/" replace />;
};

const AppRoutes = () => (
  <Suspense fallback={<div className="flex justify-center items-center h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
  </div>}>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/training-courses" element={<TrainingCourses />} />
      <Route path="/certificates" element={<Certificates />} />
      <Route path="/simulations" element={<Simulations />} />
      <Route path="/challenge-center" element={<ChallengeCenter />} />
      <Route path="/news" element={<CyberNewsFeed />} />
      <Route path="/leaderboard" element={<Leaderboard />} />

      <Route path="/admin" element={<RoleGuard allow={['admin']}><AdminDashboard /></RoleGuard>} />
      <Route path="/trainees" element={<RoleGuard allow={['admin']}><Trainees /></RoleGuard>} />
      <Route path="/smart-analytics" element={<RoleGuard allow={['admin']}><SmartAnalytics /></RoleGuard>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
