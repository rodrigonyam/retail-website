import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  Rating,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  FavoriteBorder,
  Favorite,
  ShoppingCart,
  Visibility,
  LocalOffer
} from '@mui/icons-material';
import { Product } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  isWishlisted = false,
  onToggleWishlist
}) => {
  const { user, isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const canAccessProduct = () => {
    if (!product.memberOnly) return true;
    if (!isAuthenticated) return false;
    
    const tierHierarchy = ['Bronze', 'Silver', 'Gold', 'Platinum'];
    const userTierIndex = tierHierarchy.indexOf(user!.membershipTier.name);
    const requiredTierIndex = tierHierarchy.indexOf(product.memberTierRequired || 'Bronze');
    
    return userTierIndex >= requiredTierIndex;
  };

  const getDiscountedPrice = () => {
    if (!isAuthenticated || !user?.membershipTier.discountPercentage) {
      return product.price;
    }
    
    return product.price * (1 - user.membershipTier.discountPercentage / 100);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (canAccessProduct()) {
      addToCart(product);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product.id);
    }
  };

  const discountedPrice = getDiscountedPrice();
  const hasDiscount = discountedPrice < product.price;
  const isOutOfStock = product.stock === 0;
  const canAccess = canAccessProduct();

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4
        },
        opacity: canAccess ? 1 : 0.6,
        position: 'relative'
      }}
      onClick={() => onViewDetails(product)}
    >
      {/* Product Image */}
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={product.images[0]}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        
        {/* Badges */}
        <Box sx={{ position: 'absolute', top: 8, left: 8, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {product.compareAtPrice && (
            <Chip
              icon={<LocalOffer />}
              label="Sale"
              size="small"
              color="error"
              sx={{ fontSize: '0.75rem' }}
            />
          )}
          
          {product.memberOnly && (
            <Chip
              label="Member Exclusive"
              size="small"
              sx={{
                bgcolor: 'gold',
                color: 'black',
                fontSize: '0.7rem',
                height: 20
              }}
            />
          )}
          
          {isOutOfStock && (
            <Chip
              label="Out of Stock"
              size="small"
              color="default"
              sx={{ fontSize: '0.75rem' }}
            />
          )}
        </Box>

        {/* Wishlist Button */}
        <IconButton
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            '&:hover': {
              bgcolor: 'white'
            }
          }}
          onClick={handleToggleWishlist}
        >
          {isWishlisted ? (
            <Favorite color="error" />
          ) : (
            <FavoriteBorder />
          )}
        </IconButton>
      </Box>

      {/* Product Info */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography gutterBottom variant="h6" component="h2" sx={{ fontSize: '1rem', lineHeight: 1.2 }}>
          {product.name}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, height: 40, overflow: 'hidden' }}>
          {product.description}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={product.averageRating} readOnly size="small" precision={0.1} />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({product.totalReviews})
          </Typography>
        </Box>

        {/* Brand */}
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          {product.brand}
        </Typography>

        {/* Price */}
        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <Typography variant="h6" component="div" color="primary.main" fontWeight="bold">
              ${discountedPrice.toFixed(2)}
            </Typography>
            
            {hasDiscount && (
              <Typography 
                variant="body2" 
                sx={{ 
                  textDecoration: 'line-through',
                  color: 'text.secondary'
                }}
              >
                ${product.price.toFixed(2)}
              </Typography>
            )}
            
            {product.compareAtPrice && (
              <Typography 
                variant="body2" 
                sx={{ 
                  textDecoration: 'line-through',
                  color: 'text.secondary'
                }}
              >
                ${product.compareAtPrice.toFixed(2)}
              </Typography>
            )}
          </Box>
          
          {hasDiscount && (
            <Chip
              label={`${user!.membershipTier.discountPercentage}% Member Discount`}
              size="small"
              color="success"
              sx={{ fontSize: '0.7rem', height: 20, mt: 0.5 }}
            />
          )}
        </Box>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
          <Button
            variant="outlined"
            startIcon={<Visibility />}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            sx={{ flex: 1 }}
          >
            View
          </Button>
          
          <Tooltip title={!canAccess ? 'Member exclusive product' : !isAuthenticated ? 'Sign in to add to cart' : ''}>
            <span style={{ flex: 1 }}>
              <Button
                variant="contained"
                startIcon={<ShoppingCart />}
                onClick={handleAddToCart}
                disabled={isOutOfStock || !canAccess}
                sx={{ width: '100%' }}
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </span>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
};