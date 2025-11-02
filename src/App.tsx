import { useAuth } from './contexts/AuthContext';
import AdminDashboard from './components/admin/AdminDashboard';
import VIPShop from './components/vip/VIPShop';

function App() {
  const { profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show admin dashboard only for admin users
  if (profile?.role === 'admin') {
    return <AdminDashboard />;
  }

  // Show VIPShop for everyone (including guests)
  // Login will be required only when adding to cart
  return <VIPShop />;
}

export default App;
