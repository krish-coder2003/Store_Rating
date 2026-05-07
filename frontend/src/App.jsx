import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import StoreManagement from './pages/StoreManagement';
import StoreBrowser from './pages/StoreBrowser';
import OwnerDashboard from './pages/OwnerDashboard';
import Settings from './pages/Settings';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;

  return <Layout>{children}</Layout>;
};

const Home = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" />;
  if (user.role === 'OWNER') return <Navigate to="/owner/dashboard" />;
  return <Navigate to="/user/stores" />;
};

const AppContent = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      <Route path="/" element={<Home />} />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={<PrivateRoute roles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/users" element={<PrivateRoute roles={['ADMIN']}><UserManagement /></PrivateRoute>} />
      <Route path="/admin/stores" element={<PrivateRoute roles={['ADMIN']}><StoreManagement /></PrivateRoute>} />

      {/* User Routes */}
      <Route path="/user/stores" element={<PrivateRoute roles={['USER']}><StoreBrowser /></PrivateRoute>} />

      {/* Owner Routes */}
      <Route path="/owner/dashboard" element={<PrivateRoute roles={['OWNER']}><OwnerDashboard /></PrivateRoute>} />

      {/* Common Routes */}
      <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
