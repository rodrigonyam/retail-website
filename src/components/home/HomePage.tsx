import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Paper,
  Avatar,
  Rating
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  ShoppingBag,
  Star,
  LocalShipping,
  Security,
  Support,
  TrendingUp,
  Diamond,
  EmojiEvents
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { mockProducts } from '../../data/mockData';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const featuredProducts = mockProducts.slice(0, 4);
  
  const features = [
    {
      icon: <LocalShipping fontSize="large" />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50 for Silver+ members'
    },
    {
      icon: <Security fontSize="large" />,
      title: 'Secure Shopping',
      description: '256-bit SSL encryption for safe transactions'
    },
    {
      icon: <Support fontSize="large" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all members'
    },
    {
      icon: <TrendingUp fontSize="large" />,
      title: 'Rewards Program',
      description: 'Earn points on every purchase and unlock exclusive perks'
    }
  ];

  const membershipBenefits = [
    {
      tier: 'Bronze',
      color: '#CD7F32',
      icon: <Star />,
      benefits: ['Member pricing', 'Standard shipping'],
      points: 'Join today!'
    },
    {
      tier: 'Silver',
      color: '#C0C0C0',
      icon: <Diamond />,
      benefits: ['5% discount', 'Priority support', 'Free shipping over $50'],
      points: '500+ points'
    },
    {
      tier: 'Gold',
      color: '#FFD700',
      icon: <EmojiEvents />,
      benefits: ['10% discount', 'Free shipping', 'Early access'],
      points: '1,500+ points'
    },
    {
      tier: 'Platinum',
      color: '#E5E4E2',
      icon: <EmojiEvents />,
      benefits: ['15% discount', 'VIP support', 'Exclusive products'],
      points: '5,000+ points'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
            Welcome to RetailPro
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Your premium destination for quality products and exclusive member benefits
          </Typography>
          
          {isAuthenticated ? (
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Welcome back, {user?.firstName}! You're a {user?.membershipTier.name} member.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
                  onClick={() => navigate('/products')}
                >
                  Shop Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                  onClick={() => navigate('/dashboard')}
                >
                  My Dashboard
                </Button>
              </Box>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
                onClick={() => navigate('/products')}
              >
                Start Shopping
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/test-accounts')}
              >
                Try Demo Accounts
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/membership')}
              >
                Join Our Membership
              </Button>
            </Box>
          )}
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom fontWeight="bold">
          Why Choose RetailPro?
        </Typography>
        <Typography variant="subtitle1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
          Experience premium shopping with exclusive member benefits
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Box textAlign="center">
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" textAlign="center" gutterBottom fontWeight="bold">
            Featured Products
          </Typography>
          <Typography variant="subtitle1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
            Discover our most popular items
          </Typography>

          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.images[0]}
                    alt={product.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h3" sx={{ fontSize: '1rem' }}>
                      {product.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={product.averageRating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        ({product.totalReviews})
                      </Typography>
                    </Box>
                    <Typography variant="h6" color="primary.main" fontWeight="bold">
                      ${product.price.toFixed(2)}
                    </Typography>
                    {product.memberOnly && (
                      <Chip label="Member Exclusive" size="small" color="primary" sx={{ mt: 1 }} />
                    )}
                  </CardContent>
                  <CardActions>
                    <Button size="small" variant="contained" fullWidth>
                      View Product
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box textAlign="center" sx={{ mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<ShoppingBag />}
              onClick={() => navigate('/products')}
            >
              View All Products
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Membership Tiers */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom fontWeight="bold">
          Membership Tiers
        </Typography>
        <Typography variant="subtitle1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
          Unlock exclusive benefits as you shop and earn points
        </Typography>

        <Grid container spacing={3}>
          {membershipBenefits.map((tier, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  height: '100%',
                  border: user?.membershipTier.name === tier.tier ? `3px solid ${tier.color}` : '1px solid rgba(0,0,0,0.12)',
                  position: 'relative'
                }}
              >
                {user?.membershipTier.name === tier.tier && (
                  <Chip
                    label="Current Tier"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      bgcolor: tier.color,
                      color: tier.tier === 'Gold' ? '#000' : '#fff',
                      fontWeight: 'bold'
                    }}
                  />
                )}
                
                <Avatar
                  sx={{
                    bgcolor: tier.color,
                    width: 56,
                    height: 56,
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  {tier.icon}
                </Avatar>
                
                <Typography variant="h6" fontWeight="bold" sx={{ color: tier.color, mb: 1 }}>
                  {tier.tier}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {tier.points}
                </Typography>
                
                <Box sx={{ textAlign: 'left' }}>
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <Typography key={benefitIndex} variant="body2" sx={{ mb: 0.5 }}>
                      • {benefit}
                    </Typography>
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center" sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/membership')}
          >
            Learn More About Membership
          </Button>
        </Box>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 6,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Ready to Start Shopping?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            {isAuthenticated 
              ? `Welcome back, ${user?.firstName}! Discover new products and earn more points.`
              : 'Join thousands of satisfied customers and start earning rewards today!'
            }
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
              onClick={() => navigate('/products')}
            >
              Browse Products
            </Button>
            {!isAuthenticated && (
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
              >
                Sign Up Free
              </Button>
            )}
            {isAuthenticated && (
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/rewards')}
              >
                View My Rewards
              </Button>
            )}
          </Box>
        </Container>
      </Box>
    </>
  );
};