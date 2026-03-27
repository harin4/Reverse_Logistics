const mongoose = require('mongoose');

const sustainabilityMetricSchema = new mongoose.Schema(
  {
    returnId: { type: mongoose.Schema.Types.ObjectId, ref: 'ReturnRequest', required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    classification: { type: String, enum: ['resell', 'repair', 'recycle', 'discard'] },

    // Calculated impact values
    wasteSavedKg: { type: Number, default: 0 },
    carbonSavedKg: { type: Number, default: 0 },
    ecoPoints: { type: Number, default: 0 },   // gamified points for customer
    reused: { type: Boolean, default: false },  // true if resell or repair

    // How values were computed (for transparency)
    calculationBasis: {
      conditionScore: Number,
      classification: String,
      productCategory: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SustainabilityMetric', sustainabilityMetricSchema);
