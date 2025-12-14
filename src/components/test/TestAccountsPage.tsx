import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useAuth } from '../../contexts/AuthContext';
import { mockUsers } from '../../data/mockData';

export const TestAccountsPage: React.FC = () => {
  const { login } = useAuth();

  const testAccounts = mockUsers.filter(user => 
    user.email === 'sarah.johnson@email.com' || 
    user.email === 'michael.chen@email.com'
  );

  const handleLogin = (email: string, password: string) => {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      login(email, password);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
        Test Accounts Demo
      </Typography>
      
      <Alert severity="info" sx={{ mb: 4 }}>
        <Typography variant="body1" gutterBottom>
          <strong>Welcome to the Enhanced Retail Website!</strong>
        </Typography>
        <Typography variant="body2">
          This website now includes comprehensive order management features including:
          order history navigation, product reviews for verified purchases, 
          item returns and refunds, and damaged item replacements. 
          Use the test accounts below to explore all features.
        </Typography>
      </Alert>

      <Grid container spacing={4}>
        {testAccounts.map((account) => (
          <Grid size={{ xs: 12, md: 6 }} key={account.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h5" fontWeight="bold">
                    {account.firstName} {account.lastName}
                  </Typography>
                  <Chip 
                    label={account.membershipTier.name}
                    sx={{
                      bgcolor: account.membershipTier.color,
                      color: account.membershipTier.name === 'Gold' ? '#000' : '#fff',
                      fontWeight: 'bold'
                    }}
                  />
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Email:</strong> {account.email}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Password:</strong> password123
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Member Since:</strong> {(account.joinDate || account.joinedAt)?.toLocaleDateString() || 'N/A'}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Total Points:</strong> {account.points.toLocaleString()}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Account Features Available:
                </Typography>

                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText 
                      primary="📦 Order History Navigation"
                      secondary="View detailed order history with tracking information"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText 
                      primary="⭐ Product Reviews"
                      secondary="Write and manage reviews for verified purchases"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText 
                      primary="↩️ Returns & Refunds"
                      secondary="Request returns and track refund status"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText 
                      primary="🔄 Item Replacements"
                      secondary="Request replacements for damaged items"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText
                      primary="🏆 Membership Benefits"
                      secondary={`${account.membershipTier.name} tier with ${account.membershipTier.discountPercentage}% discount`}
                    />
                  </ListItem>
                </List>

                <Box sx={{ mt: 3 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={() => handleLogin(account.email, 'password123')}
                  >
                    Login as {account.firstName}
                  </Button>
                </Box>

                {account.email === 'sarah.johnson@email.com' && (
                  <Box sx={{ mt: 2 }}>
                    <Alert severity="success" variant="outlined">
                      <Typography variant="caption">
                        <strong>Sarah's Account Highlights:</strong><br />
                        • 6 orders with $8,750 total spent<br />
                        • Platinum member with 15% discount<br />
                        • Multiple product reviews<br />
                        • Active return request in progress
                      </Typography>
                    </Alert>
                  </Box>
                )}

                {account.email === 'michael.chen@email.com' && (
                  <Box sx={{ mt: 2 }}>
                    <Alert severity="info" variant="outlined">
                      <Typography variant="caption">
                        <strong>Michael's Account Highlights:</strong><br />
                        • 4 orders with $3,420 total spent<br />
                        • Gold member with 10% discount<br />
                        • Several verified product reviews<br />
                        • Clean order history perfect for testing
                      </Typography>
                    </Alert>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, p: 3, bgcolor: 'grey.100', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          🎯 How to Test the New Features:
        </Typography>
        
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>1. Order Management:</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              • Login with either account<br />
              • Navigate to "My Orders" from dashboard or header menu<br />
              • View detailed order history with status tracking<br />
              • Click on any order to see full details
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>2. Product Reviews:</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              • Go to Orders → Reviews tab<br />
              • See existing reviews with verification badges<br />
              • Write new reviews for eligible items<br />
              • Add photos and detailed feedback
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>3. Returns & Replacements:</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              • Go to Orders → Returns tab<br />
              • View active return requests with status tracking<br />
              • Initiate new returns from order details<br />
              • Choose between return for refund or replacement
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>4. Enhanced Dashboard:</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              • Quick action cards for easy navigation<br />
              • Updated stats showing order metrics<br />
              • Membership progress tracking<br />
              • Direct links to all new features
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default TestAccountsPage;
