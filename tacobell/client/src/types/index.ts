// Tipos de la API
export interface Category {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  sortOrder: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  badge?: string | null;
  rating: number;
  isAvailable: boolean;
  isFeatured: boolean;
  categoryId: number;
  category?: Category;
  isFavorite?: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
  phone?: string;
  address?: string;
}

export interface OrderItem {
  id: number;
  quantity: number;
  unitPrice: number;
  notes?: string;
  product: Product;
}

export interface Order {
  id: number;
  userId?: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentMethod: 'CASH' | 'CARD_ON_DELIVERY';
  status: 'PENDING' | 'PREPARING' | 'COMPLETED' | 'CANCELLED';
  total: number;
  createdAt: string;
  items: OrderItem[];
}

export interface Coupon {
  id: number;
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  discount?: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  expiresAt?: string | null;
  isActive: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ValidationError {
  path: string[];
  message: string;
}