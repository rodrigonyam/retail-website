import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Tab,
  Tabs,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Rating,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Alert,
  Divider,
  Avatar,
  IconButton
} from '@mui/material';
import {
  Visibility,
  RateReview,
  Undo,
  SwapHoriz,
  LocalShipping,
  CheckCircle,
  Cancel,
  Schedule,
  PhotoCamera
} from '@mui/icons-material';
import { Order, OrderItem, Review, ReturnRequest } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { mockOrders, mockReviews, mockReturnRequests } from '../../data/mockData';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`order-tabpanel-${index}`}
      aria-labelledby={`order-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

export const OrderManagement: React.FC = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [returnDialogOpen, setReturnDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<OrderItem | null>(null);
  
  // Review form state
  const [reviewRating, setReviewRating] = useState<number | null>(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  
  // Return form state
  const [returnReason, setReturnReason] = useState('');
  const [returnType, setReturnType] = useState<'return' | 'replace'>('return');
  const [returnDescription, setReturnDescription] = useState('');

  // Get user's orders
  const userOrders = user ? mockOrders.filter(order => order.userId === user.id) : [];
  
  // Get user's reviews
  const userReviews = user ? mockReviews.filter(review => review.userId === user.id) : [];
  
  // Get user's return requests
  const userReturns = user ? mockReturnRequests.filter(request => request.userId === user.id) : [];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle />;
      case 'shipped': return <LocalShipping />;
      case 'processing': return <Schedule />;
      case 'cancelled': return <Cancel />;
      default: return <Schedule />;
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
  };

  const handleWriteReview = (item: OrderItem) => {
    setSelectedItem(item);
    setReviewDialogOpen(true);
  };

  const handleReturnItem = (item: OrderItem) => {
    setSelectedItem(item);
    setReturnDialogOpen(true);
  };

  const handleSubmitReview = () => {
    if (selectedItem && reviewRating && reviewTitle && reviewComment) {
      // In a real app, this would submit to an API
      console.log('Submitting review:', {
        productId: selectedItem.productId,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment
      });
      
      // Reset form
      setReviewRating(5);
      setReviewTitle('');
      setReviewComment('');
      setReviewDialogOpen(false);
      setSelectedItem(null);
    }
  };

  const handleSubmitReturn = () => {
    if (selectedItem && returnReason && returnDescription) {
      // In a real app, this would submit to an API
      console.log('Submitting return request:', {
        orderItemId: selectedItem.id,
        reason: returnReason,
        type: returnType,
        description: returnDescription
      });
      
      // Reset form
      setReturnReason('');
      setReturnType('return');
      setReturnDescription('');
      setReturnDialogOpen(false);
      setSelectedItem(null);
    }
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="info">Please log in to view your orders.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Order Management
      </Typography>
      
      <Paper sx={{ width: '100%', mt: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="order management tabs">
          <Tab label={`Orders (${userOrders.length})`} />
          <Tab label={`Reviews (${userReviews.length})`} />
          <Tab label={`Returns (${userReturns.length})`} />
        </Tabs>
        
        {/* Orders Tab */}
        <TabPanel value={tabValue} index={0}>
          {userOrders.length === 0 ? (
            <Alert severity="info">No orders found.</Alert>
          ) : (
            <Box sx={{ overflowX: 'auto' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order #</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Items</TableCell>
                    <TableCell>Total</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell sx={{ fontWeight: 'bold' }}>{order.orderNumber}</TableCell>
                      <TableCell>{order.createdAt.toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Chip
                          icon={getStatusIcon(order.status)}
                          label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          color={getStatusColor(order.status) as any}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{order.items.length} items</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>${order.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => handleViewOrder(order)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        </TabPanel>
        
        {/* Reviews Tab */}
        <TabPanel value={tabValue} index={1}>
          {userReviews.length === 0 ? (
            <Alert severity="info">No reviews written yet.</Alert>
          ) : (
            <Box sx={{ display: 'grid', gap: 3 }}>
              {userReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="h6" fontWeight="bold">
                        {review.title}
                      </Typography>
                      {review.verified && (
                        <Chip label="Verified Purchase" color="success" size="small" />
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {review.comment}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" color="text.secondary">
                        Written on {review.createdAt.toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {review.helpful} people found this helpful
                      </Typography>
                    </Box>
                    {review.response && (
                      <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                          Response from {review.response.author}:
                        </Typography>
                        <Typography variant="body2">
                          {review.response.message}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </TabPanel>
        
        {/* Returns Tab */}
        <TabPanel value={tabValue} index={2}>
          {userReturns.length === 0 ? (
            <Alert severity="info">No return requests found.</Alert>
          ) : (
            <Box sx={{ display: 'grid', gap: 3 }}>
              {userReturns.map((returnRequest) => (
                <Card key={returnRequest.id}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" fontWeight="bold">
                          {returnRequest.requestType === 'return' ? 'Return' : 'Replacement'} Request
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Request ID: {returnRequest.id}
                        </Typography>
                      </Box>
                      <Chip 
                        label={returnRequest.status.charAt(0).toUpperCase() + returnRequest.status.slice(1)}
                        color={returnRequest.status === 'approved' ? 'success' : 'default'}
                      />
                    </Box>
                    <Typography variant="body2" paragraph>
                      <strong>Reason:</strong> {returnRequest.reason.replace('_', ' ').toLowerCase()}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      <strong>Description:</strong> {returnRequest.description}
                    </Typography>
                    {returnRequest.trackingNumber && (
                      <Typography variant="body2" paragraph>
                        <strong>Tracking Number:</strong> {returnRequest.trackingNumber}
                      </Typography>
                    )}
                    {returnRequest.notes && (
                      <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
                        <Typography variant="body2">
                          <strong>Notes:</strong> {returnRequest.notes}
                        </Typography>
                      </Box>
                    )}
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                      Requested on {returnRequest.createdAt.toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </TabPanel>
      </Paper>

      {/* Order Detail Dialog */}
      <Dialog 
        open={!!selectedOrder} 
        onClose={() => setSelectedOrder(null)}
        maxWidth="md"
        fullWidth
      >
        {selectedOrder && (
          <>
            <DialogTitle>
              Order Details - {selectedOrder.orderNumber}
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Order Date:</strong> {selectedOrder.createdAt.toLocaleDateString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Status:</strong> {selectedOrder.status}
                </Typography>
                {selectedOrder.trackingNumber && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Tracking:</strong> {selectedOrder.trackingNumber}
                  </Typography>
                )}
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>Items Ordered:</Typography>
              {selectedOrder.items.map((item) => (
                <Card key={item.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <CardMedia
                        component="img"
                        sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }}
                        image={item.product.images[0]}
                        alt={item.product.name}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {item.product.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Quantity: {item.quantity} | Price: ${item.price.toFixed(2)}
                        </Typography>
                        {item.memberDiscount && (
                          <Typography variant="body2" color="success.main">
                            Member Discount: -${item.memberDiscount.toFixed(2)}
                          </Typography>
                        )}
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
                        {item.canReview && (
                          <Button
                            size="small"
                            startIcon={<RateReview />}
                            onClick={() => handleWriteReview(item)}
                            disabled={!!item.reviewId}
                          >
                            {item.reviewId ? 'Reviewed' : 'Write Review'}
                          </Button>
                        )}
                        {item.canReturn && (
                          <Button
                            size="small"
                            startIcon={returnType === 'return' ? <Undo /> : <SwapHoriz />}
                            onClick={() => handleReturnItem(item)}
                            disabled={!!item.returnRequestId}
                          >
                            {item.returnRequestId ? 'Return Requested' : 'Return/Replace'}
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedOrder(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onClose={() => setReviewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Write a Review</DialogTitle>
        <DialogContent>
          {selectedItem && (
            <Box sx={{ pt: 1 }}>
              <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
                <CardMedia
                  component="img"
                  sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }}
                  image={selectedItem.product.images[0]}
                  alt={selectedItem.product.name}
                />
                <Typography variant="subtitle1" fontWeight="bold">
                  {selectedItem.product.name}
                </Typography>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography component="legend" gutterBottom>Rating</Typography>
                <Rating
                  name="review-rating"
                  value={reviewRating}
                  onChange={(event, newValue) => setReviewRating(newValue)}
                />
              </Box>
              
              <TextField
                fullWidth
                label="Review Title"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                margin="normal"
                placeholder="Summarize your experience"
              />
              
              <TextField
                fullWidth
                label="Review"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                margin="normal"
                multiline
                rows={4}
                placeholder="Tell others about your experience with this product"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmitReview} variant="contained" disabled={!reviewRating || !reviewTitle || !reviewComment}>
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>

      {/* Return Dialog */}
      <Dialog open={returnDialogOpen} onClose={() => setReturnDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Return or Replace Item</DialogTitle>
        <DialogContent>
          {selectedItem && (
            <Box sx={{ pt: 1 }}>
              <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
                <CardMedia
                  component="img"
                  sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }}
                  image={selectedItem.product.images[0]}
                  alt={selectedItem.product.name}
                />
                <Typography variant="subtitle1" fontWeight="bold">
                  {selectedItem.product.name}
                </Typography>
              </Box>
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Request Type</InputLabel>
                <Select
                  value={returnType}
                  onChange={(e) => setReturnType(e.target.value as 'return' | 'replace')}
                  label="Request Type"
                >
                  <MenuItem value="return">Return for Refund</MenuItem>
                  <MenuItem value="replace">Replace Item</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Reason</InputLabel>
                <Select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  label="Reason"
                >
                  <MenuItem value="defective">Defective/Damaged</MenuItem>
                  <MenuItem value="wrong_item">Wrong Item Received</MenuItem>
                  <MenuItem value="not_as_described">Not as Described</MenuItem>
                  <MenuItem value="changed_mind">Changed My Mind</MenuItem>
                  <MenuItem value="damaged_shipping">Damaged in Shipping</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
              
              <TextField
                fullWidth
                label="Description"
                value={returnDescription}
                onChange={(e) => setReturnDescription(e.target.value)}
                margin="normal"
                multiline
                rows={3}
                placeholder="Please describe the issue in detail"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReturnDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleSubmitReturn} 
            variant="contained" 
            disabled={!returnReason || !returnDescription}
          >
            Submit Request
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default OrderManagement;