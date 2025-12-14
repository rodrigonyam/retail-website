import { Product, Category, User, Order, Review, ReturnRequest } from '../types';

// Mock categories
export const mockCategories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
  },
  {
    id: 'clothing',
    name: 'Clothing',
    slug: 'clothing',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'
  },
  {
    id: 'home',
    name: 'Home & Garden',
    slug: 'home-garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
  },
  {
    id: 'beauty',
    name: 'Beauty & Health',
    slug: 'beauty-health',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
  },
  {
    id: 'books',
    name: 'Books & Media',
    slug: 'books-media',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
  }
];

// Mock products
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    compareAtPrice: 399.99,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600'
    ],
    category: mockCategories[0],
    subcategory: 'Audio',
    brand: 'AudioTech',
    sku: 'AT-WH-001',
    stock: 45,
    isActive: true,
    tags: ['wireless', 'noise-cancelling', 'premium'],
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Weight': '280g',
      'Driver Size': '40mm'
    },
    reviews: [
      {
        id: '1',
        userId: '1',
        productId: 'product1',
        orderId: 'order1',
        userName: 'John D.',
        rating: 5,
        title: 'Excellent sound quality!',
        comment: 'These headphones exceeded my expectations. The sound is crystal clear and the noise cancellation works perfectly.',
        createdAt: new Date('2024-01-15'),
        verified: true,
        helpful: 12
      }
    ],
    averageRating: 4.8,
    totalReviews: 156,
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and smart notifications. Track your health and stay connected.',
    price: 249.99,
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
    ],
    category: mockCategories[0],
    subcategory: 'Wearables',
    brand: 'FitTech',
    sku: 'FT-SW-002',
    stock: 28,
    isActive: true,
    tags: ['fitness', 'smartwatch', 'health'],
    specifications: {
      'Battery Life': '7 days',
      'Display': '1.4" AMOLED',
      'Water Resistance': '5ATM',
      'Sensors': 'Heart Rate, GPS, Accelerometer'
    },
    reviews: [],
    averageRating: 4.6,
    totalReviews: 89,
    createdAt: new Date('2024-01-10'),
    memberOnly: true,
    memberTierRequired: 'Silver'
  },
  {
    id: '3',
    name: 'Designer Cotton T-Shirt',
    description: 'Premium organic cotton t-shirt with modern fit and stylish design. Available in multiple colors and sizes.',
    price: 39.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600'
    ],
    category: mockCategories[1],
    subcategory: 'T-Shirts',
    brand: 'StyleCo',
    sku: 'SC-TS-003',
    stock: 120,
    isActive: true,
    tags: ['cotton', 'organic', 'casual'],
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine Washable',
      'Origin': 'Made in USA'
    },
    reviews: [],
    averageRating: 4.4,
    totalReviews: 234,
    createdAt: new Date('2024-01-05')
  },
  {
    id: '4',
    name: 'Professional Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and precise temperature control. Perfect for coffee enthusiasts.',
    price: 179.99,
    compareAtPrice: 219.99,
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600'
    ],
    category: mockCategories[2],
    subcategory: 'Kitchen Appliances',
    brand: 'BrewMaster',
    sku: 'BM-CM-004',
    stock: 15,
    isActive: true,
    tags: ['coffee', 'programmable', 'thermal'],
    specifications: {
      'Capacity': '12 cups',
      'Carafe': 'Thermal Stainless Steel',
      'Auto-Shut Off': 'Yes',
      'Programmable': '24-hour timer'
    },
    reviews: [],
    averageRating: 4.7,
    totalReviews: 67,
    createdAt: new Date('2024-01-12')
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    description: 'High-quality non-slip yoga mat with extra cushioning for comfort and stability during workouts.',
    price: 59.99,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
      'https://images.unsplash.com/photo-1506629905607-af5f6be90ea7?w=600'
    ],
    category: mockCategories[3],
    subcategory: 'Yoga & Pilates',
    brand: 'ZenFit',
    sku: 'ZF-YM-005',
    stock: 75,
    isActive: true,
    tags: ['yoga', 'non-slip', 'exercise'],
    specifications: {
      'Thickness': '6mm',
      'Material': 'Natural Rubber',
      'Dimensions': '183cm x 61cm',
      'Weight': '1.8kg'
    },
    reviews: [],
    averageRating: 4.5,
    totalReviews: 123,
    createdAt: new Date('2024-01-08')
  },
  {
    id: '6',
    name: 'Luxury Face Cream',
    description: 'Anti-aging face cream with natural ingredients and advanced peptides. Suitable for all skin types.',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=600',
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600'
    ],
    category: mockCategories[4],
    subcategory: 'Skincare',
    brand: 'LuxeSkin',
    sku: 'LS-FC-006',
    stock: 32,
    isActive: true,
    tags: ['anti-aging', 'luxury', 'skincare'],
    specifications: {
      'Size': '50ml',
      'Skin Type': 'All Types',
      'Key Ingredients': 'Peptides, Hyaluronic Acid',
      'Paraben Free': 'Yes'
    },
    reviews: [],
    averageRating: 4.9,
    totalReviews: 45,
    createdAt: new Date('2024-01-20'),
    memberOnly: true,
    memberTierRequired: 'Gold'
  },
  {
    id: '7',
    name: 'Best Seller Novel',
    description: 'Award-winning thriller novel by renowned author. A gripping tale of mystery and suspense.',
    price: 16.99,
    compareAtPrice: 24.99,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600'
    ],
    category: mockCategories[5],
    subcategory: 'Fiction',
    brand: 'PageTurner Publishing',
    sku: 'PT-BK-007',
    stock: 200,
    isActive: true,
    tags: ['thriller', 'bestseller', 'fiction'],
    specifications: {
      'Pages': '432',
      'Publisher': 'PageTurner Publishing',
      'Language': 'English',
      'Format': 'Paperback'
    },
    reviews: [],
    averageRating: 4.6,
    totalReviews: 892,
    createdAt: new Date('2024-01-03')
  },
  {
    id: '8',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=600'
    ],
    category: mockCategories[0],
    subcategory: 'Accessories',
    brand: 'ChargeTech',
    sku: 'CT-WC-008',
    stock: 85,
    isActive: true,
    tags: ['wireless', 'charging', 'qi-compatible'],
    specifications: {
      'Output': '10W Fast Charge',
      'Compatibility': 'Qi-enabled devices',
      'Cable': 'USB-C included',
      'Indicator': 'LED light'
    },
    reviews: [],
    averageRating: 4.3,
    totalReviews: 167,
    createdAt: new Date('2024-01-18')
  }
];

// Enhanced Mock Data for Test Accounts

// Mock Users with comprehensive profiles
export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'sarah.johnson@email.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    membershipTier: {
      id: 'platinum',
      name: 'Platinum',
      color: '#E5E4E2',
      pointsRequired: 7500,
      benefits: ['25% discount', 'Free shipping', 'Priority support', 'Concierge service', 'Early access'],
      discountPercentage: 25,
      freeShippingThreshold: 0,
      exclusiveAccess: true,
      pointsMultiplier: 3,
      perksIncluded: ['early_access', 'free_returns', 'priority_support', 'concierge_service', 'exclusive_products']
    },
    points: 3250,
    createdAt: new Date('2022-03-10'),
    joinedAt: new Date('2022-03-10'),
    totalSpent: 8750.50,
    addresses: [
      {
        id: 'addr-1',
        type: 'home',
        street: '456 Oak Avenue',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94102',
        country: 'USA',
        isDefault: true
      },
      {
        id: 'addr-2',
        type: 'work',
        street: '789 Market Street, Suite 400',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103',
        country: 'USA',
        isDefault: false
      }
    ],
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      newsletter: true
    }
  },
  {
    id: 'user-2',
    email: 'michael.chen@email.com',
    firstName: 'Michael',
    lastName: 'Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    membershipTier: {
      id: 'gold',
      name: 'Gold',
      color: '#FFD700',
      pointsRequired: 2500,
      benefits: ['15% discount', 'Free shipping on $75+', 'Priority support', 'Early access'],
      discountPercentage: 15,
      freeShippingThreshold: 75,
      exclusiveAccess: true,
      pointsMultiplier: 2,
      perksIncluded: ['early_access', 'free_returns', 'priority_support']
    },
    points: 1680,
    createdAt: new Date('2023-07-22'),
    joinedAt: new Date('2023-07-22'),
    totalSpent: 3420.25,
    addresses: [
      {
        id: 'addr-3',
        type: 'home',
        street: '321 Pine Street',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98101',
        country: 'USA',
        isDefault: true
      }
    ],
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      newsletter: false
    }
  }
];

// Mock Orders with detailed history
export const mockOrders: Order[] = [
  // Sarah's Orders
  {
    id: 'ord-001',
    userId: 'user-1',
    orderNumber: 'ORD-2024-001',
    status: 'delivered',
    items: [
      {
        id: 'item-001-1',
        productId: '1',
        product: mockProducts[0],
        quantity: 2,
        size: 'M',
        color: 'Black',
        addedAt: new Date('2024-11-15'),
        price: 299.99,
        memberDiscount: 75.00,
        canReview: true,
        canReturn: false,
        reviewId: 'rev-001'
      },
      {
        id: 'item-001-2',
        productId: '2',
        product: mockProducts[1],
        quantity: 1,
        addedAt: new Date('2024-11-15'),
        price: 159.99,
        memberDiscount: 40.00,
        canReview: true,
        canReturn: false,
        reviewId: 'rev-002'
      }
    ],
    subtotal: 759.97,
    tax: 60.80,
    shipping: 0,
    discount: 115.00,
    total: 705.77,
    shippingAddress: {
      id: 'addr-1',
      type: 'home',
      street: '456 Oak Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true
    },
    billingAddress: {
      id: 'addr-1',
      type: 'home',
      street: '456 Oak Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true
    },
    paymentMethod: {
      type: 'card',
      last4: '8888',
      brand: 'American Express'
    },
    createdAt: new Date('2024-11-15'),
    estimatedDelivery: new Date('2024-11-20'),
    deliveredAt: new Date('2024-11-18'),
    trackingNumber: 'TN001122334455',
    pointsEarned: 2117,
    couponCodes: ['PLATINUM25']
  },
  {
    id: 'ord-002',
    userId: 'user-1',
    orderNumber: 'ORD-2024-002',
    status: 'delivered',
    items: [
      {
        id: 'item-002-1',
        productId: '3',
        product: mockProducts[2],
        quantity: 1,
        addedAt: new Date('2024-10-20'),
        price: 89.99,
        memberDiscount: 22.50,
        canReview: true,
        canReturn: true,
        returnRequestId: 'ret-001'
      }
    ],
    subtotal: 89.99,
    tax: 7.20,
    shipping: 0,
    discount: 22.50,
    total: 74.69,
    shippingAddress: {
      id: 'addr-1',
      type: 'home',
      street: '456 Oak Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true
    },
    billingAddress: {
      id: 'addr-1',
      type: 'home',
      street: '456 Oak Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true
    },
    paymentMethod: {
      type: 'card',
      last4: '8888',
      brand: 'American Express'
    },
    createdAt: new Date('2024-10-20'),
    estimatedDelivery: new Date('2024-10-25'),
    deliveredAt: new Date('2024-10-23'),
    trackingNumber: 'TN002233445566',
    pointsEarned: 224,
    couponCodes: ['PLATINUM25']
  },
  
  // Michael's Orders
  {
    id: 'ord-003',
    userId: 'user-2',
    orderNumber: 'ORD-2024-003',
    status: 'delivered',
    items: [
      {
        id: 'item-003-1',
        productId: '4',
        product: mockProducts[3],
        quantity: 1,
        size: 'L',
        color: 'Blue',
        addedAt: new Date('2024-11-05'),
        price: 79.99,
        memberDiscount: 12.00,
        canReview: true,
        canReturn: true,
        reviewId: 'rev-003'
      },
      {
        id: 'item-003-2',
        productId: '5',
        product: mockProducts[4],
        quantity: 2,
        addedAt: new Date('2024-11-05'),
        price: 49.99,
        memberDiscount: 15.00,
        canReview: true,
        canReturn: false
      }
    ],
    subtotal: 179.97,
    tax: 14.40,
    shipping: 8.99,
    discount: 27.00,
    total: 176.36,
    shippingAddress: {
      id: 'addr-3',
      type: 'home',
      street: '321 Pine Street',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      isDefault: true
    },
    billingAddress: {
      id: 'addr-3',
      type: 'home',
      street: '321 Pine Street',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      isDefault: true
    },
    paymentMethod: {
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 8,
      expiryYear: 2027
    },
    createdAt: new Date('2024-11-05'),
    estimatedDelivery: new Date('2024-11-12'),
    deliveredAt: new Date('2024-11-10'),
    trackingNumber: 'TN003344556677',
    pointsEarned: 353,
    couponCodes: ['GOLD15']
  },
  {
    id: 'ord-004',
    userId: 'user-2',
    orderNumber: 'ORD-2024-004',
    status: 'shipped',
    items: [
      {
        id: 'item-004-1',
        productId: '6',
        product: mockProducts[5],
        quantity: 3,
        addedAt: new Date('2024-12-01'),
        price: 24.99,
        memberDiscount: 11.25,
        canReview: false,
        canReturn: true
      },
      {
        id: 'item-004-2',
        productId: '1',
        product: mockProducts[0],
        quantity: 1,
        size: 'M',
        color: 'White',
        addedAt: new Date('2024-12-01'),
        price: 299.99,
        memberDiscount: 45.00,
        canReview: false,
        canReturn: true
      }
    ],
    subtotal: 374.96,
    tax: 30.00,
    shipping: 0,
    discount: 56.25,
    total: 348.71,
    shippingAddress: {
      id: 'addr-3',
      type: 'home',
      street: '321 Pine Street',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      isDefault: true
    },
    billingAddress: {
      id: 'addr-3',
      type: 'home',
      street: '321 Pine Street',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      isDefault: true
    },
    paymentMethod: {
      type: 'paypal'
    },
    createdAt: new Date('2024-12-01'),
    estimatedDelivery: new Date('2024-12-15'),
    trackingNumber: 'TN004455667788',
    pointsEarned: 697,
    couponCodes: ['GOLD15']
  }
];

// Mock Reviews with detailed feedback
export const mockReviews: Review[] = [
  {
    id: 'rev-001',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    productId: '1',
    orderId: 'ord-001',
    rating: 5,
    title: 'Exceptional sound quality!',
    comment: 'These wireless headphones exceeded all my expectations. The noise cancellation is fantastic and the sound quality is crystal clear. Perfect for both work calls and music.',
    createdAt: new Date('2024-11-25'),
    verified: true,
    helpful: 18,
    response: {
      message: 'Thank you so much for your wonderful review, Sarah! We\'re thrilled that you love the sound quality.',
      createdAt: new Date('2024-11-26'),
      author: 'Customer Service Team'
    }
  },
  {
    id: 'rev-002',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    productId: '2',
    orderId: 'ord-001',
    rating: 4,
    title: 'Great fitness tracker',
    comment: 'Love the fitness tracking features and the battery life is impressive. Only wish it was a bit more water resistant.',
    createdAt: new Date('2024-11-20'),
    verified: true,
    helpful: 12,
    images: ['https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=300&fit=crop']
  },
  {
    id: 'rev-003',
    userId: 'user-2',
    userName: 'Michael Chen',
    productId: '4',
    orderId: 'ord-003',
    rating: 5,
    title: 'Perfect casual shirt',
    comment: 'The fit is perfect and the material feels premium. Great for both casual and business casual occasions. Will definitely buy more colors!',
    createdAt: new Date('2024-11-12'),
    verified: true,
    helpful: 8,
    response: {
      message: 'Thanks Michael! We\'re so glad you love the fit and quality. Check out our new colors in the same style!',
      createdAt: new Date('2024-11-13'),
      author: 'Product Team'
    }
  }
];

// Mock Return Requests
export const mockReturnRequests: ReturnRequest[] = [
  {
    id: 'ret-001',
    orderId: 'ord-002',
    orderItemId: 'item-002-1',
    userId: 'user-1',
    productId: '3',
    reason: 'defective',
    description: 'The sports jacket arrived with a defective zipper that won\'t close properly.',
    requestType: 'replace',
    status: 'approved',
    createdAt: new Date('2024-10-28'),
    processedAt: new Date('2024-10-29'),
    trackingNumber: 'RTN001234567',
    notes: 'Replacement unit shipped on 2024-10-30.'
  }
];