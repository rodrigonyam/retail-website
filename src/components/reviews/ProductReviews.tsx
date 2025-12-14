import React, { useState } from 'react';
import {
  Box,
  Typography,
  Rating,
  Button,
  TextField,
  Avatar,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ImageList,
  ImageListItem,
  Pagination
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  ThumbUp,
  ThumbDown,
  Flag,
  PhotoCamera,
  Verified
} from '@mui/icons-material';
import { Review, Product } from '../../types';
import { mockReviews } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

interface ProductReviewsProps {
  product: Product;
  onReviewSubmitted?: (review: Review) => void;
}

interface ReviewItemProps {
  review: Review;
  onHelpfulClick: (reviewId: string, isHelpful: boolean) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ review, onHelpfulClick }) => {
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {review.userName.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                {review.userName}
              </Typography>
              {review.verified && (
                <Chip
                  icon={<Verified />}
                  label="Verified Purchase"
                  size="small"
                  color="success"
                  variant="outlined"
                />
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
              <Rating value={review.rating} readOnly size="small" />
              <Typography variant="caption" color="text.secondary">
                {review.createdAt.toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {review.title}
        </Typography>
        
        <Typography variant="body2" paragraph>
          {review.comment}
        </Typography>

        {review.images && review.images.length > 0 && (
          <ImageList sx={{ width: '100%', height: 200, mb: 2 }} cols={4} rowHeight={180}>
            {review.images.map((image, index) => (
              <ImageListItem key={index}>
                <img
                  src={image}
                  alt={`Review image ${index + 1}`}
                  loading="lazy"
                  style={{ objectFit: 'cover' }}
                />
              </ImageListItem>
            ))}
          </ImageList>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              startIcon={<ThumbUp />}
              onClick={() => onHelpfulClick(review.id, true)}
              sx={{ minWidth: 'auto' }}
            >
              Helpful ({review.helpful})
            </Button>
            <Button
              size="small"
              startIcon={<ThumbDown />}
              onClick={() => onHelpfulClick(review.id, false)}
              sx={{ minWidth: 'auto' }}
            >
              Not Helpful
            </Button>
          </Box>
          
          <IconButton size="small" onClick={() => setReportDialogOpen(true)}>
            <Flag fontSize="small" />
          </IconButton>
        </Box>

        {review.response && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="subtitle2" fontWeight="bold" color="primary.main" gutterBottom>
              Response from {review.response.author}:
            </Typography>
            <Typography variant="body2">
              {review.response.message}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              {review.response.createdAt.toLocaleDateString()}
            </Typography>
          </Box>
        )}

        {/* Report Dialog */}
        <Dialog open={reportDialogOpen} onClose={() => setReportDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Report Review</DialogTitle>
          <DialogContent>
            <Typography variant="body2" gutterBottom>
              Please let us know why you're reporting this review:
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              margin="normal"
              placeholder="Describe the issue..."
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setReportDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => setReportDialogOpen(false)}>
              Submit Report
            </Button>
          </DialogActions>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export const ProductReviews: React.FC<ProductReviewsProps> = ({ 
  product, 
  onReviewSubmitted 
}) => {
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState<number | null>(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;

  // Get reviews for this product
  const productReviews = mockReviews.filter(review => review.productId === product.id);
  
  // Calculate pagination
  const totalPages = Math.ceil(productReviews.length / reviewsPerPage);
  const paginatedReviews = productReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage
  );

  // Calculate average rating
  const averageRating = productReviews.length > 0 
    ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length 
    : 0;

  // Rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map(stars => ({
    stars,
    count: productReviews.filter(review => review.rating === stars).length,
    percentage: productReviews.length > 0 
      ? (productReviews.filter(review => review.rating === stars).length / productReviews.length) * 100 
      : 0
  }));

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setImages(prev => [...prev, ...files].slice(0, 4)); // Limit to 4 images
  };

  const handleSubmitReview = () => {
    if (!rating || !title || !comment) return;

    const newReview: Review = {
      id: `review-${Date.now()}`,
      userId: user!.id,
      userName: `${user!.firstName} ${user!.lastName}`,
      productId: product.id,
      orderId: 'order-123', // In real app, this would come from order context
      rating,
      title,
      comment,
      verified: true, // Would be determined by actual purchase
      helpful: 0,
      createdAt: new Date(),
      images: images.map(file => URL.createObjectURL(file)) // In real app, would upload to server
    };

    if (onReviewSubmitted) {
      onReviewSubmitted(newReview);
    }

    // Reset form
    setRating(5);
    setTitle('');
    setComment('');
    setImages([]);
    setShowReviewForm(false);
  };

  const handleHelpfulClick = (reviewId: string, isHelpful: boolean) => {
    // In real app, this would update the review's helpful count
    console.log(`Marked review ${reviewId} as ${isHelpful ? 'helpful' : 'not helpful'}`);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Customer Reviews
      </Typography>

      {/* Review Summary */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" fontWeight="bold">
                  {averageRating.toFixed(1)}
                </Typography>
                <Rating value={averageRating} readOnly precision={0.1} />
                <Typography variant="body2" color="text.secondary">
                  Based on {productReviews.length} reviews
                </Typography>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {ratingDistribution.map(({ stars, count, percentage }) => (
                  <Box key={stars} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body2" sx={{ minWidth: 60 }}>
                      {stars} stars
                    </Typography>
                    <Box 
                      sx={{ 
                        flex: 1, 
                        height: 8, 
                        bgcolor: 'grey.200', 
                        borderRadius: 1,
                        overflow: 'hidden'
                      }}
                    >
                      <Box 
                        sx={{ 
                          width: `${percentage}%`, 
                          height: '100%', 
                          bgcolor: 'primary.main' 
                        }} 
                      />
                    </Box>
                    <Typography variant="body2" sx={{ minWidth: 40 }}>
                      {count}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {isAuthenticated ? (
              <Button 
                variant="contained" 
                onClick={() => setShowReviewForm(!showReviewForm)}
              >
                Write a Review
              </Button>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Please log in to write a review
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Write Review Form */}
      {showReviewForm && isAuthenticated && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Write Your Review
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography component="legend" gutterBottom>
                Overall Rating
              </Typography>
              <Rating
                name="review-rating"
                value={rating}
                onChange={(event, newValue) => setRating(newValue)}
                size="large"
              />
            </Box>

            <TextField
              fullWidth
              label="Review Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              margin="normal"
              placeholder="Summarize your experience"
            />

            <TextField
              fullWidth
              label="Your Review"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              margin="normal"
              multiline
              rows={4}
              placeholder="Tell others about your experience with this product"
            />

            <Box sx={{ mt: 2, mb: 2 }}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCamera />}
                sx={{ mr: 2 }}
              >
                Add Photos
                <input
                  type="file"
                  hidden
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </Button>
              <Typography variant="caption" color="text.secondary">
                Add up to 4 photos (optional)
              </Typography>

              {images.length > 0 && (
                <ImageList sx={{ width: '100%', height: 120, mt: 2 }} cols={4} rowHeight={100}>
                  {images.map((file, index) => (
                    <ImageListItem key={index}>
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Upload ${index + 1}`}
                        loading="lazy"
                        style={{ objectFit: 'cover' }}
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                variant="contained" 
                onClick={handleSubmitReview}
                disabled={!rating || !title || !comment}
              >
                Submit Review
              </Button>
              <Button 
                variant="outlined" 
                onClick={() => setShowReviewForm(false)}
              >
                Cancel
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <Box>
        {paginatedReviews.length === 0 ? (
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            No reviews yet. Be the first to review this product!
          </Typography>
        ) : (
          <>
            {paginatedReviews.map((review) => (
              <ReviewItem 
                key={review.id} 
                review={review} 
                onHelpfulClick={handleHelpfulClick}
              />
            ))}

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(event, value) => setCurrentPage(value)}
                  color="primary"
                />
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default ProductReviews;