import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  List,
  ListItem,
  ListItemText,
  Chip,
  Button,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  Divider
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  Receipt,
  RateReview,
  Undo,
  ShoppingBag,
  FavoriteBorder,
  Settings,
  Star,
  LocalShipping,
  TrendingUp,
  Support,
  CardGiftcard
} from '@mui/icons-material';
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

export const UserDashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);

  if (!isAuthenticated || !user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          User Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Please sign in to access your dashboard.
        </Typography>
      </Container>
    );
  }

  // Mock data for orders and activity
  const mockOrders = [
    {
      id: 'ORD-001',
      date: new Date('2024-01-15'),
      total: 299.99,
      status: 'delivered',
      items: 3
    },
    {
      id: 'ORD-002',
      date: new Date('2024-01-20'),
      total: 149.99,
      status: 'shipped',
      items: 2
    },
    {
      id: 'ORD-003',
      date: new Date('2024-01-25'),
      total: 89.99,
      status: 'processing',
      items: 1
    }
  ];

  const mockStats = {
    totalOrders: 15,
    totalSpent: 2450.50,
    pointsEarned: user.points,
    favoriteProducts: 12,
    reviewsWritten: 8
  };

  const getProgressToNextTier = () => {
    const tiers = [
      { name: 'Bronze', points: 0 },
      { name: 'Silver', points: 500 },
      { name: 'Gold', points: 1500 },
      { name: 'Platinum', points: 5000 }
    ];
    
    const currentTierIndex = tiers.findIndex(tier => tier.name === user.membershipTier.name);
    const nextTier = tiers[currentTierIndex + 1];
    
    if (!nextTier) return { progress: 100, pointsNeeded: 0, nextTier: null };
    
    const pointsNeeded = nextTier.points - user.points;
    const totalNeeded = nextTier.points - tiers[currentTierIndex].points;
    const earned = user.points - tiers[currentTierIndex].points;
    const progress = (earned / totalNeeded) * 100;
    
    return { progress: Math.min(progress, 100), pointsNeeded: Math.max(pointsNeeded, 0), nextTier };
  };

  const tierProgress = getProgressToNextTier();

  const getStatusColor = (status: string) => {
    const colors = {
      delivered: 'success',
      shipped: 'info',
      processing: 'warning',
      pending: 'default',
      cancelled: 'error'
    };
    return colors[status as keyof typeof colors] || 'default';
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Welcome back, {user.firstName}!
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Manage your account, orders, and preferences
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Sidebar - Profile Overview */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: user.membershipTier.color,
                  fontSize: '2rem',
                  mx: 'auto',
                  mb: 2
                }}
              >
                {user.firstName[0]}{user.lastName[0]}
              </Avatar>
              <Typography variant="h6" fontWeight="bold">
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
              <Chip
                icon={<Star />}
                label={user.membershipTier.name}
                sx={{
                  mt: 1,
                  bgcolor: user.membershipTier.color,
                  color: user.membershipTier.name === 'Gold' ? '#000' : '#fff',
                  fontWeight: 'bold'
                }}
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Membership Progress */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Membership Progress
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {user.points} points
                {tierProgress.nextTier && ` • ${tierProgress.pointsNeeded} to ${tierProgress.nextTier.name}`}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={tierProgress.progress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  '& .MuiLinearProgress-bar': {
                    bgcolor: user.membershipTier.color
                  }
                }}
              />
            </Box>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<Settings />}
              onClick={() => setTabValue(2)}
            >
              Account Settings
            </Button>
          </Paper>

          {/* Quick Stats */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Quick Stats
            </Typography>
            <List dense>
              <ListItem sx={{ px: 0 }}>
                <ListItemText 
                  primary="Total Orders" 
                  secondary={mockStats.totalOrders}
                />
              </ListItem>
              <ListItem sx={{ px: 0 }}>
                <ListItemText 
                  primary="Total Spent" 
                  secondary={`$${mockStats.totalSpent.toFixed(2)}`}
                />
              </ListItem>
              <ListItem sx={{ px: 0 }}>
                <ListItemText 
                  primary="Points Earned" 
                  secondary={mockStats.pointsEarned}
                />
              </ListItem>
              <ListItem sx={{ px: 0 }}>
                <ListItemText 
                  primary="Wishlist Items" 
                  secondary={mockStats.favoriteProducts}
                />
              </ListItem>
              <ListItem sx={{ px: 0 }}>
                <ListItemText 
                  primary="Reviews Written" 
                  secondary={mockStats.reviewsWritten}
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Main Content */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.main', color: 'white' }}>
                <ShoppingBag sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" fontWeight="bold">
                  {mockStats.totalOrders}
                </Typography>
                <Typography variant="body2">
                  Total Orders
                </Typography>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'success.main', color: 'white' }}>
                <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" fontWeight="bold">
                  ${mockStats.totalSpent.toFixed(0)}
                </Typography>
                <Typography variant="body2">
                  Total Spent
                </Typography>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.main', color: 'white' }}>
                <CardGiftcard sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" fontWeight="bold">
                  {user.points}
                </Typography>
                <Typography variant="body2">
                  Reward Points
                </Typography>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'error.main', color: 'white' }}>
                <FavoriteBorder sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" fontWeight="bold">
                  {mockStats.favoriteProducts}
                </Typography>
                <Typography variant="body2">
                  Wishlist Items
                </Typography>
              </Card>
            </Grid>
          </Grid>

          {/* Quick Actions */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Quick Actions
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Receipt color="primary" sx={{ mr: 2, fontSize: 30 }} />
                    <Typography variant="h6" fontWeight="bold">
                      My Orders
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    View order history, track shipments, and manage returns
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button 
                    variant="contained" 
                    fullWidth
                    onClick={() => navigate('/orders')}
                  >
                    View Orders
                  </Button>
                </CardActions>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <RateReview color="primary" sx={{ mr: 2, fontSize: 30 }} />
                    <Typography variant="h6" fontWeight="bold">
                      Product Reviews
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    Write reviews for purchased items and help others
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    onClick={() => navigate('/orders?tab=1')}
                  >
                    My Reviews
                  </Button>
                </CardActions>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Support color="primary" sx={{ mr: 2, fontSize: 30 }} />
                    <Typography variant="h6" fontWeight="bold">
                      Returns & Support
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    Return items, request replacements, and get support
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    onClick={() => navigate('/orders?tab=2')}
                  >
                    Returns & Support
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          </Grid>

          {/* Tabs */}
          <Paper>
            <Tabs
              value={tabValue}
              onChange={(_, newValue) => setTabValue(newValue)}
              variant="fullWidth"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              <Tab label="Recent Orders" />
              <Tab label="Wishlist" />
              <Tab label="Profile Settings" />
              <Tab label="Membership Benefits" />
            </Tabs>

            {/* Recent Orders Tab */}
            <TabPanel value={tabValue} index={0}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Items</TableCell>
                      <TableCell>Total</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell sx={{ fontWeight: 'bold' }}>{order.id}</TableCell>
                        <TableCell>{order.date.toLocaleDateString()}</TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell>${order.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <Chip
                            label={order.status}
                            color={getStatusColor(order.status) as any}
                            size="small"
                            sx={{ textTransform: 'capitalize' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Button size="small" variant="outlined">
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button 
                  variant="outlined" 
                  size="large"
                  onClick={() => navigate('/orders')}
                >
                  View All Orders
                </Button>
              </Box>
            </TabPanel>

            {/* Wishlist Tab */}
            <TabPanel value={tabValue} index={1}>
              <Typography variant="h6" gutterBottom>
                Your Wishlist
              </Typography>
              <Typography variant="body1" color="text.secondary">
                You have {mockStats.favoriteProducts} items in your wishlist.
              </Typography>
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button variant="contained" size="large">
                  View Wishlist
                </Button>
              </Box>
            </TabPanel>

            {/* Profile Settings Tab */}
            <TabPanel value={tabValue} index={2}>
              <Typography variant="h6" gutterBottom>
                Account Settings
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Personal Information
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText primary="Name" secondary={`${user.firstName} ${user.lastName}`} />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Email" secondary={user.email} />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Member Since" secondary={user.createdAt.toLocaleDateString()} />
                      </ListItem>
                    </List>
                    <Button variant="outlined" sx={{ mt: 2 }}>
                      Edit Profile
                    </Button>
                  </Paper>
                </Grid>
                
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Preferences
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText 
                          primary="Email Notifications" 
                          secondary={user.preferences.emailNotifications ? 'Enabled' : 'Disabled'} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="SMS Notifications" 
                          secondary={user.preferences.smsNotifications ? 'Enabled' : 'Disabled'} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Newsletter" 
                          secondary={user.preferences.newsletter ? 'Subscribed' : 'Unsubscribed'} 
                        />
                      </ListItem>
                    </List>
                    <Button variant="outlined" sx={{ mt: 2 }}>
                      Update Preferences
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            </TabPanel>

            {/* Membership Benefits Tab */}
            <TabPanel value={tabValue} index={3}>
              <Typography variant="h6" gutterBottom>
                {user.membershipTier.name} Membership Benefits
              </Typography>
              <List>
                {user.membershipTier.benefits.map((benefit, index) => (
                  <ListItem key={index}>
                    <ListItemText
                      primary={benefit}
                      secondary={
                        benefit.includes('discount') ? `You save ${user.membershipTier.discountPercentage}% on every order` :
                        benefit.includes('shipping') ? `Free shipping on orders over $${user.membershipTier.freeShippingThreshold}` :
                        undefined
                      }
                    />
                  </ListItem>
                ))}
              </List>
              
              <Box sx={{ mt: 3 }}>
                <Button variant="contained" sx={{ mr: 2 }}>
                  View All Perks
                </Button>
                <Button variant="outlined">
                  Upgrade Membership
                </Button>
              </Box>
            </TabPanel>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
