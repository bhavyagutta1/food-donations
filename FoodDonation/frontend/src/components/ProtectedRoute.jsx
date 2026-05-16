import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Center, Loader } from '@mantine/core';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Center h="100vh">
        <Loader size="lg" color="green" />
      </Center>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Admin uses isAdmin flag, not activeRole
  if (allowedRoles?.includes('admin')) {
    if (!user.isAdmin) return <Navigate to="/select-role" replace />;
    return children;
  }

  // Non-admin: must have an activeRole selected this session
  if (!user.activeRole) {
    return <Navigate to="/select-role" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.activeRole)) {
    // Redirect to their current active dashboard
    if (user.isAdmin) return <Navigate to="/admin" replace />;
    if (user.activeRole === 'donor') return <Navigate to="/donor" replace />;
    if (user.activeRole === 'volunteer') return <Navigate to="/volunteer" replace />;
    return <Navigate to="/select-role" replace />;
  }

  return children;
};

export default ProtectedRoute;
