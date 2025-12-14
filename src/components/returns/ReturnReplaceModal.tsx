import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert,
  Divider,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  Undo,
  SwapHoriz,
  LocalShipping,
  CheckCircle,
  Schedule,
  PhotoCamera,
  Warning
} from '@mui/icons-material';
import { OrderItem, ReturnRequest } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface ReturnReplaceModalProps {
  open: boolean;
  onClose: () => void;
  orderItem: OrderItem;
  onSubmit: (request: Partial<ReturnRequest>) => void;
}

interface ReturnStatusProps {
  returnRequest: ReturnRequest;
}

const returnReasons = [
  { value: 'defective', label: 'Defective or damaged item' },
  { value: 'wrong_item', label: 'Wrong item received' },
  { value: 'not_as_described', label: 'Item not as described' },
  { value: 'changed_mind', label: 'Changed my mind' },
  { value: 'damaged_shipping', label: 'Damaged during shipping' },
  { value: 'quality_issues', label: 'Quality issues' },
  { value: 'size_fit', label: 'Size or fit issues' },
  { value: 'other', label: 'Other' }
];

const ReturnStatusTracker: React.FC<ReturnStatusProps> = ({ returnRequest }) => {
  const getStepIndex = (status: string) => {
    switch (status) {
      case 'pending': return 0;
      case 'approved': return 1;
      case 'shipped': return 2;
      case 'received': return 3;
      case 'processing': return 4;
      case 'completed': return 5;
      case 'rejected': return -1;
      default: return 0;
    }
  };

  const steps = [
    {
      label: 'Request Submitted',
      description: 'Your return/replacement request has been submitted',
      icon: <Schedule />
    },
    {
      label: 'Request Approved',
      description: 'Your request has been reviewed and approved',
      icon: <CheckCircle />
    },
    {
      label: 'Return Label Sent',
      description: 'Return shipping label has been sent to your email',
      icon: <LocalShipping />
    },
    {
      label: 'Item Shipped Back',
      description: 'You have shipped the item back to us',
      icon: <LocalShipping />
    },
    {
      label: 'Item Received',
      description: 'We have received your returned item',
      icon: <CheckCircle />
    },
    {
      label: 'Completed',
      description: returnRequest.requestType === 'return' 
        ? 'Refund has been processed' 
        : 'Replacement item has been shipped',
      icon: <CheckCircle />
    }
  ];

  const activeStep = getStepIndex(returnRequest.status);

  if (returnRequest.status === 'rejected') {
    return (
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Alert severity="error">
            <Typography variant="h6" gutterBottom>
              Request Rejected
            </Typography>
            <Typography variant="body2">
              Your return/replacement request has been rejected.
            </Typography>
            {returnRequest.notes && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Reason:</strong> {returnRequest.notes}
              </Typography>
            )}
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {returnRequest.requestType === 'return' ? 'Return' : 'Replacement'} Status
        </Typography>
        
        <Stepper activeStep={activeStep} orientation="vertical">
          {steps.map((step, index) => (
            <Step key={step.label}>
              <StepLabel icon={step.icon}>
                {step.label}
              </StepLabel>
              <StepContent>
                <Typography variant="body2" color="text.secondary">
                  {step.description}
                </Typography>
                {index === activeStep && returnRequest.trackingNumber && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="body2">
                      <strong>Tracking Number:</strong> {returnRequest.trackingNumber}
                    </Typography>
                  </Box>
                )}
              </StepContent>
            </Step>
          ))}
        </Stepper>

        {returnRequest.notes && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
            <Typography variant="body2">
              <strong>Additional Notes:</strong> {returnRequest.notes}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export const ReturnReplaceModal: React.FC<ReturnReplaceModalProps> = ({
  open,
  onClose,
  orderItem,
  onSubmit
}) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [requestType, setRequestType] = useState<'return' | 'replace'>('return');
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [condition, setCondition] = useState('');
  const [hasOriginalPackaging, setHasOriginalPackaging] = useState(false);
  const [hasReceipt, setHasReceipt] = useState(true);
  const [images, setImages] = useState<File[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleNext = () => {
    setStep(prev => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!reason || !description || !agreedToTerms) return;

    const returnRequest: Partial<ReturnRequest> = {
      userId: user!.id,
      orderItemId: orderItem.id,
      requestType,
      reason: reason as any,
      description,
      status: 'pending',
      createdAt: new Date(),
      images: images.map(file => URL.createObjectURL(file))
    };

    onSubmit(returnRequest);
    handleClose();
  };

  const handleClose = () => {
    // Reset form
    setStep(1);
    setRequestType('return');
    setReason('');
    setDescription('');
    setCondition('');
    setHasOriginalPackaging(false);
    setHasReceipt(true);
    setImages([]);
    setAgreedToTerms(false);
    onClose();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setImages(prev => [...prev, ...files].slice(0, 5));
  };

  const isStepValid = (stepNumber: number) => {
    switch (stepNumber) {
      case 1: return requestType && reason;
      case 2: return description.length >= 10;
      case 3: return agreedToTerms;
      default: return false;
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {requestType === 'return' ? 'Return Item' : 'Replace Item'}
      </DialogTitle>
      
      <DialogContent>
        {/* Item Information */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CardMedia
                component="img"
                sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }}
                image={orderItem.product.images[0]}
                alt={orderItem.product.name}
              />
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {orderItem.product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Quantity: {orderItem.quantity} | Price: ${orderItem.price.toFixed(2)}
                </Typography>
                <Chip 
                  label="Eligible for return/replacement" 
                  color="success" 
                  size="small" 
                  sx={{ mt: 1 }} 
                />
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Step 1: Request Type and Reason */}
        {step === 1 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              What would you like to do?
            </Typography>
            
            <RadioGroup
              value={requestType}
              onChange={(e) => setRequestType(e.target.value as 'return' | 'replace')}
              sx={{ mb: 3 }}
            >
              <FormControlLabel 
                value="return" 
                control={<Radio />} 
                label={
                  <Box>
                    <Typography variant="body1" fontWeight="bold">
                      Return for Refund
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Get a full refund to your original payment method
                    </Typography>
                  </Box>
                }
              />
              <FormControlLabel 
                value="replace" 
                control={<Radio />} 
                label={
                  <Box>
                    <Typography variant="body1" fontWeight="bold">
                      Replace Item
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Get a replacement of the same item
                    </Typography>
                  </Box>
                }
              />
            </RadioGroup>

            <FormControl fullWidth margin="normal">
              <InputLabel>Reason for {requestType}</InputLabel>
              <Select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                label={`Reason for ${requestType}`}
              >
                {returnReasons.map((reasonOption) => (
                  <MenuItem key={reasonOption.value} value={reasonOption.value}>
                    {reasonOption.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {reason === 'other' && (
              <TextField
                fullWidth
                label="Please specify"
                margin="normal"
                placeholder="Tell us more about your reason"
              />
            )}
          </Box>
        )}

        {/* Step 2: Details and Images */}
        {step === 2 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Tell us more details
            </Typography>

            <TextField
              fullWidth
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              margin="normal"
              multiline
              rows={4}
              placeholder="Please provide details about the issue (minimum 10 characters)"
              helperText={`${description.length}/10 characters minimum`}
            />

            <FormControl fullWidth margin="normal">
              <InputLabel>Item Condition</InputLabel>
              <Select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                label="Item Condition"
              >
                <MenuItem value="new">Like new - unused</MenuItem>
                <MenuItem value="lightly_used">Lightly used</MenuItem>
                <MenuItem value="used">Used</MenuItem>
                <MenuItem value="damaged">Damaged</MenuItem>
              </Select>
            </FormControl>

            <FormGroup sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={hasOriginalPackaging}
                    onChange={(e) => setHasOriginalPackaging(e.target.checked)}
                  />
                }
                label="I have the original packaging"
              />
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={hasReceipt}
                    onChange={(e) => setHasReceipt(e.target.checked)}
                  />
                }
                label="I have the receipt/order confirmation"
              />
            </FormGroup>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Upload Photos (Optional but recommended)
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCamera />}
                sx={{ mb: 2 }}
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
              <Typography variant="caption" color="text.secondary" display="block">
                Photos help us process your request faster
              </Typography>

              {images.length > 0 && (
                <Grid container spacing={1} sx={{ mt: 1 }}>
                  {images.map((file, index) => (
                    <Grid size={{ xs: 3 }} key={index}>
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Upload ${index + 1}`}
                        style={{ 
                          width: '100%', 
                          height: 80, 
                          objectFit: 'cover',
                          borderRadius: 4
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Box>
        )}

        {/* Step 3: Review and Submit */}
        {step === 3 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Your Request
            </Typography>

            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="subtitle2" gutterBottom>
                  Request Type: <strong>{requestType === 'return' ? 'Return for Refund' : 'Replacement'}</strong>
                </Typography>
                <Typography variant="subtitle2" gutterBottom>
                  Reason: <strong>{returnReasons.find(r => r.value === reason)?.label}</strong>
                </Typography>
                <Typography variant="subtitle2" gutterBottom>
                  Description: <strong>{description}</strong>
                </Typography>
                {images.length > 0 && (
                  <Typography variant="subtitle2" gutterBottom>
                    Photos: <strong>{images.length} uploaded</strong>
                  </Typography>
                )}
              </CardContent>
            </Card>

            <Alert severity="info" sx={{ mb: 3 }}>
              <Typography variant="body2">
                {requestType === 'return' 
                  ? 'Once approved, you will receive a prepaid return label via email. Refunds are processed within 3-5 business days after we receive your item.'
                  : 'Once approved, you will receive a prepaid return label. Your replacement will be shipped after we receive the original item.'
                }
              </Typography>
            </Alert>

            <FormControlLabel
              control={
                <Checkbox 
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                />
              }
              label={
                <Typography variant="body2">
                  I agree to the return/replacement terms and conditions
                </Typography>
              }
            />
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={handleClose}>
          Cancel
        </Button>
        
        {step > 1 && (
          <Button onClick={handleBack}>
            Back
          </Button>
        )}
        
        {step < 3 ? (
          <Button 
            variant="contained" 
            onClick={handleNext}
            disabled={!isStepValid(step)}
          >
            Next
          </Button>
        ) : (
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            disabled={!isStepValid(step)}
          >
            Submit Request
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export { ReturnStatusTracker };
export default ReturnReplaceModal;