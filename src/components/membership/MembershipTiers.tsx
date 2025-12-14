import React from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Chip,
  Paper,
  LinearProgress,
  Divider
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  CheckCircle,
  Star,
  Diamond,
  EmojiEvents,
  LocalShipping,
  Percent,
  AccessTime,
  Stars
} from '@mui/icons-material';
import { useAuth, mockMembershipTiers } from '../../contexts/AuthContext';

export const MembershipTiers: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  const getCurrentTierProgress = () => {
    if (!user) return { current: 0, next: 0, progress: 0 };
    
    const currentTier = user.membershipTier;
    const currentTierIndex = mockMembershipTiers.findIndex(tier => tier.id === currentTier.id);
    const nextTier = currentTierIndex < mockMembershipTiers.length - 1 
      ? mockMembershipTiers[currentTierIndex + 1]
      : null;
    
    if (!nextTier) {
      return { current: user.points, next: currentTier.pointsRequired, progress: 100 };
    }
    
    const pointsNeeded = nextTier.pointsRequired - currentTier.pointsRequired;
    const pointsEarned = user.points - currentTier.pointsRequired;
    const progress = Math.min((pointsEarned / pointsNeeded) * 100, 100);
    
    return {
      current: user.points,
      next: nextTier.pointsRequired,
      progress,
      nextTierName: nextTier.name
    };
  };

  const getTierIcon = (tierName: string) => {
    const icons = {
      Bronze: <Star sx={{ color: '#CD7F32' }} />,
      Silver: <Diamond sx={{ color: '#C0C0C0' }} />,
      Gold: <EmojiEvents sx={{ color: '#FFD700' }} />,
      Platinum: <Stars sx={{ color: '#E5E4E2' }} />
    };
    return icons[tierName as keyof typeof icons] || <Star />;
  };

  const getBenefitIcon = (benefit: string) => {
    if (benefit.toLowerCase().includes('shipping')) return <LocalShipping />;
    if (benefit.toLowerCase().includes('discount') || benefit.toLowerCase().includes('%')) return <Percent />;
    if (benefit.toLowerCase().includes('access') || benefit.toLowerCase().includes('early')) return <AccessTime />;
    return <CheckCircle />;
  };

  const tierProgress = getCurrentTierProgress();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" textAlign="center">
        Membership Tiers
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Unlock exclusive benefits and rewards as you shop with us
      </Typography>

      {/* Current User Status */}
      {isAuthenticated && user && (
        <Paper sx={{ p: 3, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                {getTierIcon(user.membershipTier.name)}
                <Typography variant="h5" fontWeight="bold">
                  {user.firstName}, you're a {user.membershipTier.name} member!
                </Typography>
              </Box>
              
              <Typography variant="body1" sx={{ mb: 2 }}>
                You have {user.points} points
              </Typography>
              
              {tierProgress.nextTierName && (
                <Box>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {tierProgress.next - user.points} points until {tierProgress.nextTierName}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={tierProgress.progress}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'rgba(255,255,255,0.3)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#FFD700'
                      }
                    }}
                  />
                </Box>
              )}
            </Grid>
            
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <Chip
                  label={`${user.membershipTier.discountPercentage}% Member Discount`}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 'bold',
                    mb: 1
                  }}
                />
                <Typography variant="body2">
                  Free shipping over ${user.membershipTier.freeShippingThreshold}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* Tier Cards */}
      <Grid container spacing={3}>
        {mockMembershipTiers.map((tier, index) => {
          const isCurrentTier = user?.membershipTier.id === tier.id;
          const isUpgrade = isAuthenticated && user && 
            mockMembershipTiers.findIndex(t => t.id === user.membershipTier.id) < index;

          return (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={tier.id}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  transform: isCurrentTier ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.2s',
                  border: isCurrentTier ? `3px solid ${tier.color}` : '1px solid rgba(0,0,0,0.12)',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    boxShadow: 4
                  }
                }}
              >
                {isCurrentTier && (
                  <Chip
                    label="Current Tier"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      bgcolor: tier.color,
                      color: tier.name === 'Gold' ? '#000' : '#fff',
                      fontWeight: 'bold',
                      zIndex: 1
                    }}
                  />
                )}

                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  {/* Tier Icon and Name */}
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ fontSize: 48, mb: 1 }}>
                      {getTierIcon(tier.name)}
                    </Box>
                    <Typography variant="h5" fontWeight="bold" sx={{ color: tier.color }}>
                      {tier.name}
                    </Typography>
                  </Box>

                  {/* Points Required */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {tier.pointsRequired === 0 ? 'Starting Tier' : `${tier.pointsRequired} Points`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {tier.pointsRequired === 0 ? 'Join today!' : 'Points required'}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Benefits */}
                  <List dense>
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <ListItem key={benefitIndex} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          {getBenefitIcon(benefit)}
                        </ListItemIcon>
                        <ListItemText
                          primary={benefit}
                          primaryTypographyProps={{ fontSize: '0.9rem' }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  {/* Key Stats */}
                  <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Grid container spacing={1} textAlign="center">
                      <Grid size={{ xs: 6 }}>
                        <Typography variant="h6" fontWeight="bold" color={tier.color}>
                          {tier.discountPercentage}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Discount
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6 }}>
                        <Typography variant="h6" fontWeight="bold" color={tier.color}>
                          ${tier.freeShippingThreshold}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Free Ship
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Action Button */}
                  <Box sx={{ mt: 3 }}>
                    {isCurrentTier ? (
                      <Button
                        fullWidth
                        variant="contained"
                        disabled
                        sx={{ bgcolor: tier.color, color: tier.name === 'Gold' ? '#000' : '#fff' }}
                      >
                        Current Tier
                      </Button>
                    ) : isUpgrade ? (
                      <Button
                        fullWidth
                        variant="outlined"
                        sx={{ 
                          borderColor: tier.color,
                          color: tier.color,
                          '&:hover': {
                            borderColor: tier.color,
                            bgcolor: `${tier.color}20`
                          }
                        }}
                      >
                        Upgrade Goal
                      </Button>
                    ) : !isAuthenticated ? (
                      <Button
                        fullWidth
                        variant="contained"
                        sx={{ bgcolor: tier.color, color: tier.name === 'Gold' ? '#000' : '#fff' }}
                      >
                        Join Now
                      </Button>
                    ) : (
                      <Button fullWidth variant="outlined" disabled>
                        Achieved
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* How to Earn Points */}
      <Paper sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" textAlign="center">
          How to Earn Points
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box textAlign="center">
              <Box sx={{ fontSize: 48, color: 'primary.main', mb: 1 }}>🛒</Box>
              <Typography variant="h6" fontWeight="bold">Purchase</Typography>
              <Typography variant="body2" color="text.secondary">
                Earn 1 point per $1 spent
              </Typography>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box textAlign="center">
              <Box sx={{ fontSize: 48, color: 'primary.main', mb: 1 }}>⭐</Box>
              <Typography variant="h6" fontWeight="bold">Reviews</Typography>
              <Typography variant="body2" color="text.secondary">
                Get 25 points per review
              </Typography>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box textAlign="center">
              <Box sx={{ fontSize: 48, color: 'primary.main', mb: 1 }}>👥</Box>
              <Typography variant="h6" fontWeight="bold">Referrals</Typography>
              <Typography variant="body2" color="text.secondary">
                Earn 500 points per referral
              </Typography>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box textAlign="center">
              <Box sx={{ fontSize: 48, color: 'primary.main', mb: 1 }}>🎂</Box>
              <Typography variant="h6" fontWeight="bold">Birthday</Typography>
              <Typography variant="body2" color="text.secondary">
                Special birthday bonus
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};
