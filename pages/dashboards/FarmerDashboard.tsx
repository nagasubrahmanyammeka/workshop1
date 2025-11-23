import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useMarket } from '@/context/MarketContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Plus, Package, TrendingUp, CloudSun, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import CropCard from '@/components/CropCard';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const { crops, addCrop } = useMarket();
  const [open, setOpen] = useState(false);
  
  const [cropForm, setCropForm] = useState({
    cropName: '',
    quantity: '',
    unit: 'kg',
    pricePerUnit: '',
    location: '',
    description: '',
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400',
  });

  const myCrops = crops.filter(crop => crop.farmerName === user?.name);

  const stats = [
    { label: 'Active Listings', value: myCrops.length, icon: Package, color: 'text-primary' },
    { label: 'Total Views', value: '247', icon: Users, color: 'text-accent' },
    { label: 'Avg. Price', value: '₹32/kg', icon: TrendingUp, color: 'text-success' },
    { label: 'Weather', value: '28°C', icon: CloudSun, color: 'text-warning' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCrop({
      farmerId: user?.id || '',
      farmerName: user?.name || '',
      cropName: cropForm.cropName,
      quantity: Number(cropForm.quantity),
      unit: cropForm.unit,
      pricePerUnit: Number(cropForm.pricePerUnit),
      location: cropForm.location,
      description: cropForm.description,
      category: cropForm.category,
      image: cropForm.image,
    });
    toast.success('Crop listing added successfully!');
    setOpen(false);
    setCropForm({
      cropName: '',
      quantity: '',
      unit: 'kg',
      pricePerUnit: '',
      location: '',
      description: '',
      category: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400',
    });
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
          <h1 className="font-heading text-3xl font-bold mb-2">Welcome back, {user?.name}! 🌾</h1>
          <p className="text-muted-foreground">Manage your crops and track your farming business</p>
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

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Manage your agricultural activities</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <Plus className="mr-2 w-4 h-4" />
                    Post New Crop
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Post New Crop</DialogTitle>
                    <DialogDescription>Add your crop to the marketplace</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cropName">Crop Name</Label>
                        <Input
                          id="cropName"
                          value={cropForm.cropName}
                          onChange={(e) => setCropForm({ ...cropForm, cropName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          value={cropForm.category}
                          onChange={(e) => setCropForm({ ...cropForm, category: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          value={cropForm.quantity}
                          onChange={(e) => setCropForm({ ...cropForm, quantity: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="unit">Unit</Label>
                        <Input
                          id="unit"
                          value={cropForm.unit}
                          onChange={(e) => setCropForm({ ...cropForm, unit: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pricePerUnit">Price per Unit (₹)</Label>
                      <Input
                        id="pricePerUnit"
                        type="number"
                        value={cropForm.pricePerUnit}
                        onChange={(e) => setCropForm({ ...cropForm, pricePerUnit: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={cropForm.location}
                        onChange={(e) => setCropForm({ ...cropForm, location: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={cropForm.description}
                        onChange={(e) => setCropForm({ ...cropForm, description: e.target.value })}
                        rows={3}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">Add Crop Listing</Button>
                  </form>
                </DialogContent>
              </Dialog>
              <Button variant="outline">View Buyer Requests</Button>
              <Button variant="outline">Weather Forecast</Button>
              <Button variant="outline">Crop Advisory</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* My Listings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-heading text-2xl font-bold mb-6">My Crop Listings</h2>
          {myCrops.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCrops.map((crop) => (
                <CropCard key={crop.id} crop={crop} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-heading text-xl font-semibold mb-2">No listings yet</h3>
                <p className="text-muted-foreground mb-6">Start by posting your first crop to the marketplace</p>
                <Button onClick={() => setOpen(true)}>
                  <Plus className="mr-2 w-4 h-4" />
                  Post Your First Crop
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default FarmerDashboard;
