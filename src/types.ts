export type Category = 
  | 'all'
  | 'laptops'
  | 'macbooks'
  | 'smartphones'
  | 'desktops'
  | 'audio'
  | 'accessories'
  | 'gaming'
  | 'storage_power';

export type Condition = 'Brand New' | 'UK Used (Grade A+)' | 'Open Box';

export interface Product {
  id: string;
  name: string;
  category: Category;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: Condition;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  isFlashDeal?: boolean;
  image: string;
  gallery: string[];
  shortDesc: string;
  specs: {
    processor?: string;
    ram?: string;
    storage?: string;
    display?: string;
    graphics?: string;
    battery?: string;
    os?: string;
    ports?: string;
    connectivity?: string;
    warranty: string;
    modelYear?: string;
    color?: string;
  };
  highlights: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  deliveryMethod: 'pickup' | 'kaduna_delivery' | 'interstate';
  address: string;
  areaInKaduna?: string;
  paymentMethod: 'whatsapp_confirm' | 'bank_transfer' | 'pay_on_pickup';
  notes?: string;
}

export interface Order {
  orderId: string;
  items: CartItem[];
  customer: CustomerDetails;
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  status: 'pending_confirmation' | 'processing' | 'ready_for_pickup' | 'delivered';
}

export interface FilterOptions {
  search: string;
  category: Category;
  brand: string;
  condition: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';
  onlyInStock: boolean;
}
