import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Center, Loader } from '@mantine/core';

import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import SelectRole from '../pages/SelectRole';
import DonorDashboard from '../pages/DonorDashboard';
import VolunteerDashboard from '../pages/VolunteerDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import CreateDonation from '../pages/CreateDonation';
import Donations from '../pages/Donations';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Center h="100vh">
        <Loader size="lg" color="green" />
      </Center>
    );
  }

  return (
    <Routes>
      {/* Public */}
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            user ? (
              user.isAdmin ? (
                <Navigate to="/admin" replace />
              ) : user.activeRole ? (
                <Navigate to={user.activeRole === 'donor' ? '/donor' : '/volunteer'} replace />
              ) : (
                <Navigate to="/select-role" replace />
              )
            ) : (
              <Home />
            )
          }
        />
        <Route
          path="/select-role"
          element={
            !user ? (
              <Navigate to="/" replace />
            ) : user.isAdmin ? (
              <Navigate to="/admin" replace />
            ) : (
              <SelectRole />
            )
          }
        />
      </Route>

      {/* Donor routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['donor']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/donor" element={<DonorDashboard />} />
        <Route path="/donor/create" element={<CreateDonation />} />
        <Route path="/donor/donations" element={<Donations />} />
      </Route>

      {/* Volunteer routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['volunteer']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/volunteer" element={<VolunteerDashboard />} />
        <Route path="/volunteer/donations" element={<VolunteerDashboard />} />
      </Route>

      {/* Admin routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminDashboard />} />
        <Route path="/admin/donations" element={<AdminDashboard />} />
        <Route path="/admin/stats" element={<AdminDashboard />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
