import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, ShoppingCart } from 'lucide-react';
import { CropListing } from '@/context/MarketContext';
import { motion } from 'framer-motion';

interface CropCardProps {
  crop: CropListing;
  onContact?: () => void;
}

const CropCard = ({ crop, onContact }: CropCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={crop.image}
            alt={crop.cropName}
            className="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <CardContent className="p-4 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-heading font-semibold text-lg">{crop.cropName}</h3>
              <p className="text-sm text-muted-foreground">by {crop.farmerName}</p>
            </div>
            <Badge variant="secondary">{crop.category}</Badge>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">{crop.description}</p>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-1" />
            {crop.location}
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-1" />
            Posted {new Date(crop.datePosted).toLocaleDateString()}
          </div>
          
          <div className="pt-2 border-t border-border">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold text-primary">₹{crop.pricePerUnit}</p>
                <p className="text-xs text-muted-foreground">per {crop.unit}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{crop.quantity} {crop.unit}</p>
                <p className="text-xs text-muted-foreground">Available</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button className="w-full" onClick={onContact}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Contact Farmer
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default CropCard;
