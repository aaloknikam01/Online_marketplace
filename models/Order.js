const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  // Order details
  productTitle: {
    type: String,
    required: true
  },
  productPrice: {
    type: Number,
    required: true,
    min: 0
  },
  discountAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  finalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  // Payment information
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'paypal', 'stripe', 'bank_transfer'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentId: String,
  transactionId: String,
  // Order status
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  // Download information
  downloadCount: {
    type: Number,
    default: 0
  },
  maxDownloads: {
    type: Number,
    default: 5
  },
  downloadExpires: {
    type: Date,
    default: () => new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year from now
  },
  downloadLinks: [{
    filename: String,
    url: String,
    expiresAt: Date
  }],
  // Timestamps
  completedAt: Date,
  cancelledAt: Date,
  refundedAt: Date,
  // Notes
  buyerNotes: String,
  sellerNotes: String,
  adminNotes: String,
  // Rating and review
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    maxlength: [1000, 'Review cannot be more than 1000 characters']
  },
  reviewDate: Date
}, {
  timestamps: true
});

// Indexes for better query performance
orderSchema.index({ buyer: 1 });
orderSchema.index({ seller: 1 });
orderSchema.index({ product: 1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ createdAt: -1 });

// Generate order number before saving
orderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }
  next();
});

// Virtual for order age in days
orderSchema.virtual('orderAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Method to check if download is allowed
orderSchema.methods.canDownload = function() {
  if (this.status !== 'completed' || this.paymentStatus !== 'completed') {
    return { allowed: false, reason: 'Order not completed or payment pending' };
  }
  
  if (this.downloadCount >= this.maxDownloads) {
    return { allowed: false, reason: 'Download limit exceeded' };
  }
  
  if (this.downloadExpires && this.downloadExpires < new Date()) {
    return { allowed: false, reason: 'Download link expired' };
  }
  
  return { allowed: true };
};

// Method to increment download count
orderSchema.methods.incrementDownload = function() {
  this.downloadCount += 1;
  return this.save();
};

// Method to complete order
orderSchema.methods.completeOrder = function() {
  this.status = 'completed';
  this.paymentStatus = 'completed';
  this.completedAt = new Date();
  return this.save();
};

// Method to cancel order
orderSchema.methods.cancelOrder = function(reason) {
  this.status = 'cancelled';
  this.cancelledAt = new Date();
  if (reason) {
    this.adminNotes = reason;
  }
  return this.save();
};

// Ensure virtuals are included in JSON output
orderSchema.set('toJSON', { virtuals: true });
orderSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Order', orderSchema); 