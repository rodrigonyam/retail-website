import React, { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  Tab,
  Tabs,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  LinearProgress
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  CardGiftcard,
  LocalShipping,
  Star,
  AccessTime,
  Percent,
  ShoppingBag,
  EmojiEvents,
  Lock,
  CheckCircle,
  Close,
  Redeem
} from '@mui/icons-material';
import { Perk, UserPerk, Coupon } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <div hidden={value !== index}>
    {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
  </div>
);

export const PerksAndRewards: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [availablePerks, setAvailablePerks] = useState<Perk[]>([]);
  const [userPerks, setUserPerks] = useState<UserPerk[]>([]);
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>([]);
  const [selectedPerk, setSelectedPerk] = useState<Perk | null>(null);
  const [redeemDialogOpen, setRedeemDialogOpen] = useState(false);

  useEffect(() => {
    // Mock data for perks and rewards
    const mockPerks: Perk[] = [
      {
        id: 'early-access',
        name: 'Early Access Sales',
        description: 'Get 24-hour early access to all sales and new product launches',
        icon: 'AccessTime',
        type: 'early_access',
        value: 24,
        membershipTierRequired: ['Silver', 'Gold', 'Platinum'],
        isActive: true,
        validFrom: new Date('2024-01-01'),
        usageLimit: 12,
        usageCount: 0
      },
      {
        id: 'free-shipping-upgrade',
        name: 'Free Express Shipping',
        description: 'Upgrade to free express shipping on all orders',
        icon: 'LocalShipping',
        type: 'free_shipping',
        value: 100,
        membershipTierRequired: ['Gold', 'Platinum'],
        isActive: true,
        validFrom: new Date('2024-01-01'),
        usageLimit: 6,
        usageCount: 0
      },
      {
        id: 'birthday-bonus',
        name: 'Birthday Bonus Points',
        description: 'Triple points on all purchases during your birthday month',
        icon: 'EmojiEvents',
        type: 'points_multiplier',
        value: 3,
        membershipTierRequired: ['Bronze', 'Silver', 'Gold', 'Platinum'],
        isActive: true,
        validFrom: new Date('2024-01-01'),
        usageLimit: 1,
        usageCount: 0
      },
      {
        id: 'vip-support',
        name: 'VIP Customer Support',
        description: 'Priority customer support with dedicated VIP line',
        icon: 'Star',
        type: 'exclusive_product',
        value: 1,
        membershipTierRequired: ['Platinum'],
        isActive: true,
        validFrom: new Date('2024-01-01'),
        usageCount: 0
      },
      {
        id: 'member-discount-boost',
        name: 'Extra Member Discount',
        description: 'Additional 5% discount on top of your membership discount',
        icon: 'Percent',
        type: 'discount',
        value: 5,
        membershipTierRequired: ['Gold', 'Platinum'],
        isActive: true,
        validFrom: new Date('2024-01-01'),
        validUntil: new Date('2024-12-31'),
        usageLimit: 3,
        usageCount: 0
      }
    ];

    const mockCoupons: Coupon[] = [
      {
        id: 'welcome15',
        code: 'WELCOME15',
        name: 'Welcome Bonus',
        description: '15% off your first order as a new member',
        type: 'percentage',
        value: 15,
        minimumOrderValue: 50,
        maximumDiscount: 50,
        membershipTierRequired: ['Bronze', 'Silver', 'Gold', 'Platinum'],
        validFrom: new Date('2024-01-01'),
        validUntil: new Date('2024-12-31'),
        usageLimit: 1,
        usageCount: 0,
        isActive: true
      },
      {
        id: 'member20',
        code: 'MEMBER20',
        name: 'Member Exclusive',
        description: '20% off for Gold and Platinum members',
        type: 'percentage',
        value: 20,
        minimumOrderValue: 100,
        membershipTierRequired: ['Gold', 'Platinum'],
        validFrom: new Date('2024-01-01'),
        validUntil: new Date('2024-06-30'),
        usageLimit: 2,
        usageCount: 0,
        isActive: true
      },
      {
        id: 'freeship',
        code: 'FREESHIP50',
        name: 'Free Shipping',
        description: 'Free shipping on orders over $50',
        type: 'free_shipping',
        value: 0,
        minimumOrderValue: 50,
        validFrom: new Date('2024-01-01'),
        validUntil: new Date('2024-12-31'),
        usageCount: 0,
        isActive: true
      }
    ];

    const mockUserPerks: UserPerk[] = [
      {
        id: 'up1',
        userId: user?.id || '1',
        perkId: 'birthday-bonus',
        perk: mockPerks[2],
        isUsed: false,
        expiresAt: new Date('2024-12-31')
      }
    ];

    setAvailablePerks(mockPerks);
    setAvailableCoupons(mockCoupons);
    setUserPerks(mockUserPerks);
  }, [user]);

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      AccessTime: <AccessTime />,
      LocalShipping: <LocalShipping />,
      EmojiEvents: <EmojiEvents />,
      Star: <Star />,
      Percent: <Percent />,
      CardGiftcard: <CardGiftcard />,
      ShoppingBag: <ShoppingBag />
    };
    return icons[iconName] || <CardGiftcard />;
  };

  const canAccessPerk = (perk: Perk) => {
    if (!isAuthenticated || !user) return false;
    return perk.membershipTierRequired.includes(user.membershipTier.name);
  };

  const handleRedeemPerk = (perk: Perk) => {
    setSelectedPerk(perk);
    setRedeemDialogOpen(true);
  };

  const confirmRedeemPerk = () => {
    if (!selectedPerk || !user) return;

    // Mock redeem logic
    const newUserPerk: UserPerk = {
      id: `up_${Date.now()}`,
      userId: user.id,
      perkId: selectedPerk.id,
      perk: selectedPerk,
      isUsed: false,
      expiresAt: selectedPerk.validUntil
    };

    setUserPerks(prev => [...prev, newUserPerk]);
    setRedeemDialogOpen(false);
    setSelectedPerk(null);
  };

  const getPointsProgress = () => {
    if (!user) return 0;
    // const nextMilestone = Math.ceil(user.points / 100) * 100;
    return ((user.points % 100) / 100) * 100;
  };

  if (!isAuthenticated) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Perks & Rewards
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Sign in to unlock exclusive member perks and rewards!
        </Typography>
        <Button variant="contained" size="large">
          Sign In to View Perks
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        Perks & Rewards
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        Unlock exclusive benefits and earn rewards with every purchase
      </Typography>

      {/* Points Summary */}
      <Paper sx={{ p: 3, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Grid container spacing={3} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Your Reward Points
            </Typography>
            <Typography variant="h3" fontWeight="bold" color="gold">
              {user?.points || 0}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Next milestone: {Math.ceil((user?.points || 0) / 100) * 100} points
            </Typography>
            <LinearProgress
              variant="determinate"
              value={getPointsProgress()}
              sx={{
                mt: 2,
                height: 8,
                borderRadius: 4,
                backgroundColor: 'rgba(255,255,255,0.3)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#FFD700'
                }
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box textAlign={{ xs: 'left', md: 'right' }}>
              <Chip
                icon={<Star />}
                label={user?.membershipTier.name}
                sx={{
                  bgcolor: user?.membershipTier.color,
                  color: user?.membershipTier.name === 'Gold' ? '#000' : '#fff',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  py: 2,
                  px: 3
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={`Available Perks (${availablePerks.filter(p => canAccessPerk(p)).length})`} />
          <Tab label={`My Perks (${userPerks.length})`} />
          <Tab label={`Coupons (${availableCoupons.length})`} />
        </Tabs>
      </Paper>

      {/* Available Perks Tab */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {availablePerks.map((perk) => {
            const canAccess = canAccessPerk(perk);
            const isRedeemed = userPerks.some(up => up.perkId === perk.id && !up.isUsed);

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={perk.id}>
                <Card
                  sx={{
                    height: '100%',
                    opacity: canAccess ? 1 : 0.6,
                    border: isRedeemed ? '2px solid gold' : undefined
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {getIcon(perk.icon)}
                      <Typography variant="h6" sx={{ ml: 1, fontWeight: 'bold' }}>
                        {perk.name}
                      </Typography>
                      {!canAccess && <Lock sx={{ ml: 'auto', color: 'text.disabled' }} />}
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {perk.description}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Chip
                        label={`${perk.membershipTierRequired.join(', ')} Members`}
                        size="small"
                        color={canAccess ? 'primary' : 'default'}
                        sx={{ mr: 1, mb: 1 }}
                      />
                      
                      {perk.usageLimit && (
                        <Chip
                          label={`${perk.usageLimit - perk.usageCount} uses left`}
                          size="small"
                          variant="outlined"
                          sx={{ mb: 1 }}
                        />
                      )}
                    </Box>

                    <Button
                      fullWidth
                      variant={isRedeemed ? 'outlined' : 'contained'}
                      disabled={!canAccess || isRedeemed}
                      startIcon={isRedeemed ? <CheckCircle /> : <Redeem />}
                      onClick={() => handleRedeemPerk(perk)}
                    >
                      {isRedeemed ? 'Redeemed' : canAccess ? 'Redeem Perk' : 'Upgrade Required'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </TabPanel>

      {/* My Perks Tab */}
      <TabPanel value={tabValue} index={1}>
        {userPerks.length === 0 ? (
          <Alert severity="info">
            You haven't redeemed any perks yet. Check out the available perks to get started!
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {userPerks.map((userPerk) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={userPerk.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {getIcon(userPerk.perk.icon)}
                      <Typography variant="h6" sx={{ ml: 1, fontWeight: 'bold' }}>
                        {userPerk.perk.name}
                      </Typography>
                      {userPerk.isUsed && <CheckCircle sx={{ ml: 'auto', color: 'success.main' }} />}
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {userPerk.perk.description}
                    </Typography>

                    {userPerk.expiresAt && (
                      <Typography variant="body2" color="warning.main" sx={{ mb: 2 }}>
                        Expires: {userPerk.expiresAt.toLocaleDateString()}
                      </Typography>
                    )}

                    <Button
                      fullWidth
                      variant={userPerk.isUsed ? 'outlined' : 'contained'}
                      disabled={userPerk.isUsed}
                    >
                      {userPerk.isUsed ? 'Used' : 'Use Perk'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </TabPanel>

      {/* Coupons Tab */}
      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {availableCoupons.map((coupon) => {
            const canAccess = !coupon.membershipTierRequired || 
              coupon.membershipTierRequired.includes(user!.membershipTier.name);

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={coupon.id}>
                <Card sx={{ opacity: canAccess ? 1 : 0.6 }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {coupon.name}
                    </Typography>
                    
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                      <Typography variant="h3" fontWeight="bold" color="primary">
                        {coupon.code}
                      </Typography>
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {coupon.description}
                    </Typography>

                    <List dense>
                      {coupon.minimumOrderValue && (
                        <ListItem sx={{ px: 0 }}>
                          <ListItemText
                            primary={`Minimum order: $${coupon.minimumOrderValue}`}
                            primaryTypographyProps={{ fontSize: '0.875rem' }}
                          />
                        </ListItem>
                      )}
                      
                      <ListItem sx={{ px: 0 }}>
                        <ListItemText
                          primary={`Valid until: ${coupon.validUntil.toLocaleDateString()}`}
                          primaryTypographyProps={{ fontSize: '0.875rem' }}
                        />
                      </ListItem>
                    </List>

                    <Button
                      fullWidth
                      variant="contained"
                      disabled={!canAccess}
                      onClick={() => {
                        navigator.clipboard.writeText(coupon.code);
                        // Show success message
                      }}
                    >
                      Copy Code
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </TabPanel>

      {/* Redeem Perk Dialog */}
      <Dialog open={redeemDialogOpen} onClose={() => setRedeemDialogOpen(false)}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          Redeem Perk
          <IconButton onClick={() => setRedeemDialogOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        
        <DialogContent>
          {selectedPerk && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedPerk.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {selectedPerk.description}
              </Typography>
              
              <Alert severity="info" sx={{ mb: 2 }}>
                Are you sure you want to redeem this perk? This action cannot be undone.
              </Alert>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button onClick={() => setRedeemDialogOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={confirmRedeemPerk}>
            Confirm Redeem
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};