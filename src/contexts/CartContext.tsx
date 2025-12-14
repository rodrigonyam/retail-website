import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Cart, CartItem, Product } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number, options?: { size?: string; color?: string }) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: (code: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const createEmptyCart = (): Cart => ({
  id: Date.now().toString(),
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  discount: 0,
  total: 0,
  appliedCoupons: []
});

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart>(createEmptyCart());

  useEffect(() => {
    // Load cart from localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const cartData = JSON.parse(storedCart);
        setCart(cartData);
      } catch (error) {
        console.error('Failed to parse stored cart:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const calculateTotals = useCallback(() => {
    const subtotal = cart.items.reduce((sum, item) => {
      let itemPrice = item.product.price;
      
      // Apply member discount if user is logged in
      if (user?.membershipTier?.discountPercentage && user.membershipTier.discountPercentage > 0) {
        itemPrice = itemPrice * (1 - user.membershipTier.discountPercentage / 100);
      }
      
      return sum + (itemPrice * item.quantity);
    }, 0);

    const tax = subtotal * 0.08; // 8% tax rate
    
    let shipping = 0;
    if (user?.membershipTier.freeShippingThreshold) {
      shipping = subtotal >= user.membershipTier.freeShippingThreshold ? 0 : 9.99;
    } else {
      shipping = subtotal >= 50 ? 0 : 9.99;
    }

    // Apply coupon discounts
    let discount = 0;
    // This would be calculated based on applied coupons in a real app

    const total = subtotal + tax + shipping - discount;

    setCart(prevCart => ({
      ...prevCart,
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      discount: Number(discount.toFixed(2)),
      total: Number(total.toFixed(2))
    }));
  }, [user]);

  useEffect(() => {
    // Recalculate totals whenever cart items change
    calculateTotals();
  }, [cart.items, cart.appliedCoupons, calculateTotals]);

  const addToCart = (
    product: Product, 
    quantity: number = 1, 
    options: { size?: string; color?: string } = {}
  ) => {
    const existingItemIndex = cart.items.findIndex(
      item => item.productId === product.id && 
               item.size === options.size && 
               item.color === options.color
    );

    if (existingItemIndex !== -1) {
      // Update quantity of existing item
      updateQuantity(cart.items[existingItemIndex].id, 
                    cart.items[existingItemIndex].quantity + quantity);
    } else {
      // Add new item
      const newItem: CartItem = {
        id: Date.now().toString(),
        productId: product.id,
        product,
        quantity,
        size: options.size,
        color: options.color,
        addedAt: new Date()
      };

      setCart(prevCart => ({
        ...prevCart,
        items: [...prevCart.items, newItem]
      }));
    }
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items.filter(item => item.id !== itemId)
    }));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    }));
  };

  const clearCart = () => {
    setCart(createEmptyCart());
  };

  const getItemCount = () => {
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  };

  const applyCoupon = async (code: string): Promise<boolean> => {
    try {
      // Mock coupon validation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In a real app, you'd validate the coupon with the backend
      const validCoupons = ['SAVE10', 'WELCOME15', 'MEMBER20'];
      
      if (validCoupons.includes(code.toUpperCase()) && !cart.appliedCoupons.includes(code)) {
        setCart(prevCart => ({
          ...prevCart,
          appliedCoupons: [...prevCart.appliedCoupons, code.toUpperCase()]
        }));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Failed to apply coupon:', error);
      return false;
    }
  };

  const removeCoupon = (code: string) => {
    setCart(prevCart => ({
      ...prevCart,
      appliedCoupons: prevCart.appliedCoupons.filter(coupon => coupon !== code)
    }));
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount,
    applyCoupon,
    removeCoupon
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};