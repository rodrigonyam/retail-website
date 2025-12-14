import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Chip,
  Button,
  Paper,
  TextField,
  InputAdornment,
  Pagination,
  CircularProgress,
  Alert
} from '@mui/material';
import { Search, FilterList, Clear } from '@mui/icons-material';
import { Product, ProductFilters } from '../../types';
import { ProductCard } from './ProductCard';
import { mockProducts, mockCategories } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

export const ProductCatalog: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [wishlistedProducts, setWishlistedProducts] = useState<string[]>([]);
  const productsPerPage = 12;

  // Filter state
  const [filters, setFilters] = useState<ProductFilters>({
    category: [],
    priceRange: { min: 0, max: 500 },
    brands: [],
    rating: 0,
    inStock: false,
    memberOnly: false,
    sortBy: 'name',
    searchQuery: ''
  });

  const [priceRange, setPriceRange] = useState<number[]>([0, 500]);

  useEffect(() => {
    // Simulate loading products
    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setLoading(false);
    }, 1000);

    // Load wishlist from localStorage
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      setWishlistedProducts(JSON.parse(savedWishlist));
    }
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = [...products];

    // Search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.category && filters.category.length > 0) {
      filtered = filtered.filter(product =>
        filters.category!.includes(product.category.id)
      );
    }

    // Price range filter
    if (filters.priceRange) {
      filtered = filtered.filter(product =>
        product.price >= filters.priceRange!.min && product.price <= filters.priceRange!.max
      );
    }

    // Brand filter
    if (filters.brands && filters.brands.length > 0) {
      filtered = filtered.filter(product =>
        filters.brands!.includes(product.brand)
      );
    }

    // Rating filter
    if (filters.rating && filters.rating > 0) {
      filtered = filtered.filter(product => product.averageRating >= filters.rating!);
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }

    // Member only filter
    if (filters.memberOnly && isAuthenticated) {
      filtered = filtered.filter(product => product.memberOnly);
    }

    // Sorting
    switch (filters.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [filters, products]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleFilterChange = (key: keyof ProductFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handlePriceRangeChange = (_: Event, newValue: number | number[]) => {
    const value = newValue as number[];
    setPriceRange(value);
    handleFilterChange('priceRange', { min: value[0], max: value[1] });
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      priceRange: { min: 0, max: 500 },
      brands: [],
      rating: 0,
      inStock: false,
      memberOnly: false,
      sortBy: 'name',
      searchQuery: ''
    });
    setPriceRange([0, 500]);
  };

  const handleToggleWishlist = (productId: string) => {
    const newWishlist = wishlistedProducts.includes(productId)
      ? wishlistedProducts.filter(id => id !== productId)
      : [...wishlistedProducts, productId];
    
    setWishlistedProducts(newWishlist);
    localStorage.setItem('wishlist', JSON.stringify(newWishlist));
  };

  const handleViewDetails = (product: Product) => {
    console.log('View product details:', product);
    // Navigate to product details page
  };

  // Get unique brands
  const availableBrands = Array.from(new Set(products.map(p => p.brand)));

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading products...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Product Catalog
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Discover our wide selection of premium products
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Filters Sidebar */}
        <Box sx={{ flex: { md: '0 0 25%' } }}>
          <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterList />
                Filters
              </Typography>
              <Button size="small" onClick={clearFilters} startIcon={<Clear />}>
                Clear
              </Button>
            </Box>

            {/* Search */}
            <TextField
              fullWidth
              placeholder="Search products..."
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            {/* Categories */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Categories</InputLabel>
              <Select
                multiple
                value={filters.category || []}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                label="Categories"
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip
                        key={value}
                        label={mockCategories.find(c => c.id === value)?.name}
                        size="small"
                      />
                    ))}
                  </Box>
                )}
              >
                {mockCategories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Price Range */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </Typography>
              <Slider
                value={priceRange}
                onChange={handlePriceRangeChange}
                valueLabelDisplay="auto"
                min={0}
                max={500}
                step={10}
                marks={[
                  { value: 0, label: '$0' },
                  { value: 250, label: '$250' },
                  { value: 500, label: '$500+' }
                ]}
              />
            </Box>

            {/* Brands */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Brands</InputLabel>
              <Select
                multiple
                value={filters.brands || []}
                onChange={(e) => handleFilterChange('brands', e.target.value)}
                label="Brands"
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip key={value} label={value} size="small" />
                    ))}
                  </Box>
                )}
              >
                {availableBrands.map((brand) => (
                  <MenuItem key={brand} value={brand}>
                    {brand}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Rating Filter */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Minimum Rating</InputLabel>
              <Select
                value={filters.rating || 0}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                label="Minimum Rating"
              >
                <MenuItem value={0}>All Ratings</MenuItem>
                <MenuItem value={4}>4+ Stars</MenuItem>
                <MenuItem value={4.5}>4.5+ Stars</MenuItem>
                <MenuItem value={5}>5 Stars Only</MenuItem>
              </Select>
            </FormControl>

            {/* Additional Filters */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button
                variant={filters.inStock ? 'contained' : 'outlined'}
                onClick={() => handleFilterChange('inStock', !filters.inStock)}
                size="small"
              >
                In Stock Only
              </Button>
              
              {isAuthenticated && (
                <Button
                  variant={filters.memberOnly ? 'contained' : 'outlined'}
                  onClick={() => handleFilterChange('memberOnly', !filters.memberOnly)}
                  size="small"
                  sx={{ bgcolor: filters.memberOnly ? 'gold' : undefined, color: filters.memberOnly ? 'black' : undefined }}
                >
                  Member Exclusive
                </Button>
              )}
            </Box>
          </Paper>
        </Box>

        {/* Products Grid */}
        <Box sx={{ flex: 1 }}>
          {/* Sort and Results Info */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="body1">
              Showing {startIndex + 1}-{Math.min(startIndex + productsPerPage, filteredProducts.length)} of {filteredProducts.length} products
            </Typography>
            
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                label="Sort By"
              >
                <MenuItem value="name">Name (A-Z)</MenuItem>
                <MenuItem value="price_asc">Price: Low to High</MenuItem>
                <MenuItem value="price_desc">Price: High to Low</MenuItem>
                <MenuItem value="rating">Highest Rated</MenuItem>
                <MenuItem value="newest">Newest</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Products */}
          {filteredProducts.length === 0 ? (
            <Alert severity="info" sx={{ mb: 3 }}>
              No products found matching your criteria. Try adjusting your filters.
            </Alert>
          ) : (
            <>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={handleViewDetails}
                    isWishlisted={wishlistedProducts.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </Box>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_, page) => setCurrentPage(page)}
                    size="large"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </>
          )}
        </Box>
      </Box>
    </Container>
  );
};