import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useMarket } from '@/context/MarketContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Tractor, TrendingUp, Users, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const VendorDashboard = () => {
  const { user } = useAuth();
  const { equipment } = useMarket();

  const stats = [
    { label: 'Equipment Listed', value: equipment.length, icon: Tractor, color: 'text-primary' },
    { label: 'Active Rentals', value: '5', icon: Package, color: 'text-accent' },
    { label: 'Total Bookings', value: '24', icon: Users, color: 'text-success' },
    { label: 'Revenue', value: '₹48k', icon: TrendingUp, color: 'text-warning' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-3xl font-bold mb-2">Welcome, {user?.name}! 🚜</h1>
          <p className="text-muted-foreground">Manage your equipment rentals and bookings</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-12 text-center">
              <Tractor className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-heading text-xl font-semibold mb-2">Equipment Management</h3>
              <p className="text-muted-foreground">Equipment rental management features coming soon</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default VendorDashboard;
