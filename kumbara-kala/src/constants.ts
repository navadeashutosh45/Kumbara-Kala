export interface Product {
  id: string;
  name: string;
  type: string;
  imageUrl: string;
  benefits: string[];
}

export interface ArtisanDetails {
  name: string;
  village: string;
  phone: string;
  whatsapp: string;
}

export interface CardStyle {
  fontFamily: string;
  fontSize: string;
  color: string;
  position: 'top' | 'middle' | 'bottom';
}

export interface StoryCard {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  imageUrl: string;
  storyText: string;
  artisanDetails?: ArtisanDetails;
  style?: CardStyle;
  createdAt: any;
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Mitticool Water Pot',
    type: 'Water Storage',
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Natural Cooling', 'Alkaline Balance', 'Mineral Rich']
  },
  {
    id: 'p2',
    name: 'Classic Clay Diya',
    type: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1542385151-efd9000782a6?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Eco-friendly', 'Traditional', 'Biodegradable']
  },
  {
    id: 'p3',
    name: 'Clay Water Bottle',
    type: 'Portable Storage',
    imageUrl: 'https://images.unsplash.com/photo-1602143301015-847240f959f6?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Plastic Free', 'Earth Infused', 'Easy Grip']
  },
  {
    id: 'p4',
    name: 'Clay Cooking Handi',
    type: 'Cookware',
    imageUrl: 'https://images.unsplash.com/photo-1518737003272-3add096057be?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Even Heat', 'Porous Cooking', 'Original Flavor']
  },
  {
    id: 'p5',
    name: 'Terracotta Garden Planter',
    type: 'Gardening',
    imageUrl: 'https://images.unsplash.com/photo-1582236812850-89196b0559f0?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Breathable', 'Self-cooling', 'Drainage Friendly']
  },
  {
    id: 'p6',
    name: 'Artisan Chai Kulhad',
    type: 'Beverage',
    imageUrl: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Earthy Aroma', 'Single Use', 'Compostable']
  },
  {
    id: 'p7',
    name: 'Udupi Clay Tawa',
    type: 'Cookware',
    imageUrl: 'https://images.unsplash.com/photo-1590234479986-e892c572023d?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Chemical Free', 'Non-stick Feel', 'Ancient Tech']
  },
  {
    id: 'p8',
    name: 'Decorative Clay Vase',
    type: 'Home Decor',
    imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1000&auto=format&fit=crop',
    benefits: ['Hand-painted', 'Sustainable Art', 'Unique Texture']
  }
];
