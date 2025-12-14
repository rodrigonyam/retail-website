// User and Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  membershipTier: MembershipTier;
  points: number;
  createdAt: Date;
  avatar?: string;
  addresses: Address[];
  preferences: UserPreferences;
  joinDate?: Date;
  joinedAt?: Date;
  totalSpent?: number;
}

export interface Address {
  id: string;
  type: 'shipping' | 'billing' | 'home' | 'work';
  firstName?: string;
  lastName?: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export interface UserPreferences {
  newsletter: boolean;
  smsNotifications: boolean;
  emailNotifications: boolean;
  pushNotifications?: boolean;
  preferredCategories?: string[];
}

// Membership Types
export interface MembershipTier {
  id: string;
  name: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  color: string;
  pointsRequired: number;
  benefits: string[];
  discountPercentage: number;
  freeShippingThreshold: number;
  exclusiveAccess: boolean;
  pointsMultiplier?: number;
  perksIncluded?: string[];
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: Category;
  subcategory?: string;
  brand: string;
  sku: string;
  stock: number;
  isActive: boolean;
  tags: string[];
  specifications: { [key: string]: string };
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
  createdAt: Date;
  memberOnly?: boolean;
  memberTierRequired?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
  parentId?: string;
  description?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  orderId: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: Date;
  verified: boolean;
  helpful: number;
  images?: string[];
  response?: {
    message: string;
    createdAt: Date;
    author: string;
  };
}

// Shopping Cart Types
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
  addedAt: Date;
}

export interface Cart {
  id: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  appliedCoupons: string[];
}

// Order Types
export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: Date;
  estimatedDelivery?: Date;
  deliveredAt?: Date;
  trackingNumber?: string;
  pointsEarned: number;
  couponCodes: string[];
}

export interface OrderItem extends CartItem {
  price: number;
  memberDiscount?: number;
  canReview: boolean;
  canReturn: boolean;
  reviewId?: string;
  returnRequestId?: string;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'returned';

export interface PaymentMethod {
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

// Perks and Rewards Types
export interface Perk {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'discount' | 'free_shipping' | 'early_access' | 'exclusive_product' | 'points_multiplier';
  value: number; // percentage for discounts, multiplier for points
  membershipTierRequired: string[];
  isActive: boolean;
  validFrom: Date;
  validUntil?: Date;
  usageLimit?: number;
  usageCount: number;
}

export interface UserPerk {
  id: string;
  userId: string;
  perkId: string;
  perk: Perk;
  isUsed: boolean;
  usedAt?: Date;
  expiresAt?: Date;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  description: string;
  type: 'percentage' | 'fixed_amount' | 'free_shipping';
  value: number;
  minimumOrderValue?: number;
  maximumDiscount?: number;
  membershipTierRequired?: string[];
  validFrom: Date;
  validUntil: Date;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
}

// Wishlist Types
export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  addedAt: Date;
  priceAlert?: number;
  notifyOnRestock: boolean;
}

// Return and Replacement Types
export interface ReturnRequest {
  id: string;
  orderId: string;
  orderItemId: string;
  userId: string;
  productId: string;
  reason: 'defective' | 'wrong_item' | 'not_as_described' | 'changed_mind' | 'damaged_shipping' | 'other';
  description: string;
  requestType: 'return' | 'replace';
  status: 'pending' | 'approved' | 'rejected' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  processedAt?: Date;
  refundAmount?: number;
  images?: string[];
  trackingNumber?: string;
  notes?: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'order_update' | 'promotion' | 'price_alert' | 'restock' | 'membership';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Filter and Search Types
export interface ProductFilters {
  category?: string[];
  priceRange?: { min: number; max: number };
  brands?: string[];
  rating?: number;
  inStock?: boolean;
  memberOnly?: boolean;
  sortBy?: 'name' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
  searchQuery?: string;
}