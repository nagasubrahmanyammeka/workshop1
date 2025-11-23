import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useMarket } from '@/context/MarketContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ShoppingCart, TrendingDown, Package, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import CropCard from '@/components/CropCard';
import { toast } from 'sonner';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const { crops } = useMarket();

  const stats = [
    { label: 'Orders', value: '12', icon: ShoppingCart, color: 'text-primary' },
    { label: 'Saved Listings', value: '8', icon: Star, color: 'text-accent' },
    { label: 'Active Requests', value: '3', icon: Package, color: 'text-success' },
    { label: 'Avg. Savings', value: '18%', icon: TrendingDown, color: 'text-warning' },
  ];

  const handleContact = () => {
    toast.success('Contact request sent to farmer!');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-3xl font-bold mb-2">Welcome, {user?.name}! 🛒</h1>
          <p className="text-muted-foreground">Browse and purchase quality crops directly from farmers</p>
        </motion.div>

        {/* Stats */}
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

        {/* Price Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle>Today's Market Prices</CardTitle>
              <CardDescription>Real-time price comparison across regions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { crop: 'Wheat', price: '₹24-28/kg', trend: 'up' },
                  { crop: 'Rice', price: '₹35-40/kg', trend: 'stable' },
                  { crop: 'Tomatoes', price: '₹38-45/kg', trend: 'down' },
                ].map((item) => (
                  <div key={item.crop} className="p-4 rounded-lg bg-muted/50">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.crop}</span>
                      <span className={`text-sm ${
                        item.trend === 'up' ? 'text-success' : 
                        item.trend === 'down' ? 'text-destructive' : 
                        'text-muted-foreground'
                      }`}>
                        {item.trend === 'up' ? '↑' : item.trend === 'down' ? '↓' : '−'} {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Available Crops */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-heading text-2xl font-bold mb-6">Available Crops</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {crops.map((crop) => (
              <CropCard key={crop.id} crop={crop} onContact={handleContact} />
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default BuyerDashboard;
