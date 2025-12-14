import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

// Context Providers
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

// Components
import { Header } from './components/layout/Header';
import { ProductCatalog } from './components/products/ProductCatalog';
import { MembershipTiers } from './components/membership/MembershipTiers';
import { PerksAndRewards } from './components/rewards/PerksAndRewards';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { OrderManagement } from './components/orders/OrderManagement';
import { TestAccountsPage } from './components/test/TestAccountsPage';
import { HomePage } from './components/home/HomePage';

// Create theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <CartProvider>
          <Router>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Header />
              
              <Box component="main" sx={{ flexGrow: 1 }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductCatalog />} />
                  <Route path="/membership" element={<MembershipTiers />} />
                  <Route path="/rewards" element={<PerksAndRewards />} />
                  <Route path="/dashboard" element={<UserDashboard />} />
                  <Route path="/orders" element={<OrderManagement />} />
                  <Route path="/test-accounts" element={<TestAccountsPage />} />
                </Routes>
              </Box>
            </Box>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

