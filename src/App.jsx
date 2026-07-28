import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StudentManagement from './pages/StudentManagement';
import FeeManagement from './pages/FeeManagement';
import FeeCollection from './pages/FeeCollection';
import Reconciliation from './pages/Reconciliation';
import TransactionAudit from './pages/TransactionAudit';
import FinancialReports from './pages/FinancialReports';
import AiAnalytics from './pages/AiAnalytics';
import StudentPortal from './pages/StudentPortal';
import ParentPortal from './pages/ParentPortal';
import Notifications from './pages/Notifications';
import SystemSettings from './pages/SystemSettings';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />

      {/* Authenticated Dashboard Workspace */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/student/portal" element={<StudentPortal />} />
        <Route path="/students" element={<StudentManagement />} />
        <Route path="/fees" element={<FeeManagement />} />
        <Route path="/collection" element={<FeeCollection />} />
        <Route path="/reconciliation" element={<Reconciliation />} />
        <Route path="/transactions" element={<TransactionAudit />} />
        <Route path="/reports" element={<FinancialReports />} />
        <Route path="/analytics" element={<AiAnalytics />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/parent/portal" element={<ParentPortal />} />
        <Route path="/settings" element={<SystemSettings />} />
      </Route>

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
