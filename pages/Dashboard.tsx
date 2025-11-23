import { useAuth } from '@/context/AuthContext';
import { Navigate } from 'react-router-dom';
import FarmerDashboard from '@/pages/dashboards/FarmerDashboard';
import BuyerDashboard from '@/pages/dashboards/BuyerDashboard';
import VendorDashboard from '@/pages/dashboards/VendorDashboard';
import AdminDashboard from '@/pages/dashboards/AdminDashboard';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  switch (user?.role) {
    case 'farmer':
      return <FarmerDashboard />;
    case 'buyer':
      return <BuyerDashboard />;
    case 'vendor':
      return <VendorDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <Navigate to="/" replace />;
  }
};

export default Dashboard;
