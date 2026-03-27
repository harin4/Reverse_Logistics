const mongoose = require('mongoose');

const pickupSlotSchema = new mongoose.Schema(
  {
    date: { type: Date, default: null },
    timeSlot: { type: String, default: null }, // e.g. "10:00 AM – 12:00 PM"
    address: { type: String, default: null },
    assignedAgentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    confirmedAt: { type: Date, default: null },
    pickedUpAt: { type: Date, default: null },
  },
  { _id: false }
);

const returnRequestSchema = new mongoose.Schema(
  {
    // References
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },

    // Return reason & condition
    reason: {
      type: String,
      enum: ['damaged', 'wrong_item', 'unused', 'defective', 'not_as_described', 'changed_mind'],
      required: true,
    },
    description: { type: String, default: '' },
    conditionScore: { type: Number, min: 1, max: 5, default: null },
    images: [String], // uploaded image URLs

    // Lifecycle status — state machine
    status: {
      type: String,
      enum: ['requested', 'pickup_scheduled', 'picked_up', 'in_transit', 'inspected', 'classified', 'routed', 'completed', 'rejected'],
      default: 'requested',
    },

    // Classification (set by admin/system after inspection)
    classification: {
      type: String,
      enum: ['resell', 'repair', 'recycle', 'discard', null],
      default: null,
    },

    // Routing
    assignedFacility: {
      type: String,
      enum: ['warehouse', 'repair_center', 'recycling_unit', 'waste_management', null],
      default: null,
    },
    assignedPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },

    // Pickup info
    pickup: { type: pickupSlotSchema, default: () => ({}) },

    // Financial
    refundAmount: { type: Number, default: 0 },
    refundStatus: {
      type: String,
      enum: ['pending', 'approved', 'processed', 'rejected'],
      default: 'pending',
    },
    refundProcessedAt: { type: Date, default: null },

    // Audit trail for status changes
    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        note: String,
      },
    ],

    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Auto-generate return ID like RT-XXXXX
returnRequestSchema.pre('save', async function (next) {
  if (this.isNew && !this.returnId) {
    const count = await mongoose.model('ReturnRequest').countDocuments();
    this.returnId = `RT-${String(8800 + count + 1).padStart(4, '0')}`;
  }
  next();
});
returnRequestSchema.add({ returnId: { type: String, unique: true } });

module.exports = mongoose.model('ReturnRequest', returnRequestSchema);
