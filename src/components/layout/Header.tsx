import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Chip,
  InputBase,
  alpha,
  Divider
} from '@mui/material';
import {
  ShoppingCart,
  Search as SearchIcon,
  FavoriteBorder,
  Menu as MenuIcon,
  Logout,
  Person,
  Settings,
  Dashboard,
  Receipt
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { LoginModal } from '../auth/LoginModal';
import { RegisterModal } from '../auth/RegisterModal';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

export const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    handleMenuClose();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      console.log('Searching for:', searchQuery);
    }
  };

  const getMembershipColor = (tierName: string) => {
    const colors = {
      Bronze: '#CD7F32',
      Silver: '#C0C0C0',
      Gold: '#FFD700',
      Platinum: '#E5E4E2'
    };
    return colors[tierName as keyof typeof colors] || '#1976d2';
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          {/* Mobile menu button */}
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ 
              flexGrow: 0, 
              display: 'flex', 
              alignItems: 'center',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            🛍️ RetailPro
          </Typography>

          {/* Navigation Links - Desktop */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, ml: 4 }}>
            <Button color="inherit" sx={{ mx: 1 }}>
              Shop
            </Button>
            <Button color="inherit" sx={{ mx: 1 }}>
              Categories
            </Button>
            <Button color="inherit" sx={{ mx: 1 }}>
              Deals
            </Button>
            <Button color="inherit" sx={{ mx: 1 }}>
              New Arrivals
            </Button>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Search Bar */}
          <SearchContainer>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <form onSubmit={handleSearch}>
              <StyledInputBase
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                inputProps={{ 'aria-label': 'search' }}
              />
            </form>
          </SearchContainer>

          {/* User Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isAuthenticated ? (
              <>
                {/* Wishlist */}
                <IconButton color="inherit">
                  <Badge badgeContent={3} color="error">
                    <FavoriteBorder />
                  </Badge>
                </IconButton>

                {/* Shopping Cart */}
                <IconButton color="inherit">
                  <Badge badgeContent={getItemCount()} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>

                {/* User Menu */}
                <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
                  <IconButton
                    onClick={handleMenuOpen}
                    sx={{ p: 0 }}
                  >
                    <Avatar 
                      sx={{ 
                        width: 32, 
                        height: 32,
                        bgcolor: getMembershipColor(user!.membershipTier.name)
                      }}
                    >
                      {user!.firstName[0]}{user!.lastName[0]}
                    </Avatar>
                  </IconButton>
                  
                  <Box sx={{ ml: 1, display: { xs: 'none', sm: 'block' } }}>
                    <Typography variant="body2" sx={{ lineHeight: 1.2 }}>
                      {user!.firstName}
                    </Typography>
                    <Chip
                      label={user!.membershipTier.name}
                      size="small"
                      sx={{
                        height: 16,
                        fontSize: '0.7rem',
                        bgcolor: getMembershipColor(user!.membershipTier.name),
                        color: user!.membershipTier.name === 'Gold' ? '#000' : '#fff'
                      }}
                    />
                  </Box>
                </Box>
              </>
            ) : (
              <>
                <Button 
                  color="inherit" 
                  onClick={() => setLoginOpen(true)}
                  sx={{ mx: 1 }}
                >
                  Sign In
                </Button>
                <Button 
                  variant="outlined" 
                  color="inherit"
                  onClick={() => setRegisterOpen(true)}
                  sx={{ 
                    mx: 1,
                    borderColor: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: alpha('#fff', 0.1)
                    }
                  }}
                >
                  Sign Up
                </Button>
              </>
            )}
          </Box>

          {/* User Menu Dropdown */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.points} points
              </Typography>
              <Chip
                label={user?.membershipTier.name}
                size="small"
                sx={{
                  mt: 0.5,
                  bgcolor: getMembershipColor(user?.membershipTier.name || ''),
                  color: user?.membershipTier.name === 'Gold' ? '#000' : '#fff'
                }}
              />
            </Box>
            <Divider />
            <MenuItem onClick={() => handleNavigate('/dashboard')}>
              <Dashboard sx={{ mr: 2 }} />
              Dashboard
            </MenuItem>
            <MenuItem onClick={() => handleNavigate('/orders')}>
              <Receipt sx={{ mr: 2 }} />
              My Orders
            </MenuItem>
            <MenuItem onClick={() => handleNavigate('/profile')}>
              <Person sx={{ mr: 2 }} />
              Profile
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <Settings sx={{ mr: 2 }} />
              Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 2 }} />
              Sign Out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Auth Modals */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />
      
      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </>
  );
};