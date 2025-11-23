import { createContext, useContext, useState, ReactNode } from 'react';

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  cropName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  location: string;
  image: string;
  description: string;
  category: string;
  datePosted: string;
}

export interface EquipmentListing {
  id: string;
  vendorId: string;
  vendorName: string;
  equipmentName: string;
  category: string;
  pricePerDay: number;
  location: string;
  image: string;
  description: string;
  availability: boolean;
}

interface MarketContextType {
  crops: CropListing[];
  equipment: EquipmentListing[];
  addCrop: (crop: Omit<CropListing, 'id' | 'datePosted'>) => void;
  addEquipment: (equipment: Omit<EquipmentListing, 'id'>) => void;
  updateCrop: (id: string, updates: Partial<CropListing>) => void;
  deleteCrop: (id: string) => void;
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

// Mock data
const mockCrops: CropListing[] = [
  {
    id: '1',
    farmerId: 'f1',
    farmerName: 'Rajesh Kumar',
    cropName: 'Organic Wheat',
    quantity: 500,
    unit: 'kg',
    pricePerUnit: 25,
    location: 'Punjab, India',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
    description: 'High-quality organic wheat, freshly harvested',
    category: 'Grains',
    datePosted: '2024-01-15',
  },
  {
    id: '2',
    farmerId: 'f2',
    farmerName: 'Priya Sharma',
    cropName: 'Fresh Tomatoes',
    quantity: 200,
    unit: 'kg',
    pricePerUnit: 40,
    location: 'Maharashtra, India',
    image: 'https://images.unsplash.com/photo-1546470427-e26264f72fef?w=400',
    description: 'Farm-fresh tomatoes, perfect for markets',
    category: 'Vegetables',
    datePosted: '2024-01-16',
  },
];

const mockEquipment: EquipmentListing[] = [
  {
    id: 'e1',
    vendorId: 'v1',
    vendorName: 'AgriTech Rentals',
    equipmentName: 'Tractor - John Deere',
    category: 'Heavy Machinery',
    pricePerDay: 2000,
    location: 'Haryana, India',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    description: 'Modern tractor suitable for all farming needs',
    availability: true,
  },
];

export const MarketProvider = ({ children }: { children: ReactNode }) => {
  const [crops, setCrops] = useState<CropListing[]>(mockCrops);
  const [equipment, setEquipment] = useState<EquipmentListing[]>(mockEquipment);

  const addCrop = (crop: Omit<CropListing, 'id' | 'datePosted'>) => {
    const newCrop: CropListing = {
      ...crop,
      id: Math.random().toString(36).substr(2, 9),
      datePosted: new Date().toISOString(),
    };
    setCrops([newCrop, ...crops]);
  };

  const addEquipment = (equip: Omit<EquipmentListing, 'id'>) => {
    const newEquipment: EquipmentListing = {
      ...equip,
      id: Math.random().toString(36).substr(2, 9),
    };
    setEquipment([newEquipment, ...equipment]);
  };

  const updateCrop = (id: string, updates: Partial<CropListing>) => {
    setCrops(crops.map(crop => crop.id === id ? { ...crop, ...updates } : crop));
  };

  const deleteCrop = (id: string) => {
    setCrops(crops.filter(crop => crop.id !== id));
  };

  return (
    <MarketContext.Provider
      value={{
        crops,
        equipment,
        addCrop,
        addEquipment,
        updateCrop,
        deleteCrop,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = () => {
  const context = useContext(MarketContext);
  if (context === undefined) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return context;
};
