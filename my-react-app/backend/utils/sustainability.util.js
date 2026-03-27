/**
 * Sustainability Impact Calculator
 * Computes waste saved, carbon saved, and eco points
 * based on return classification and product details.
 */

// Base weight estimates per category (kg) — used for waste calculation
const CATEGORY_WEIGHT = {
  Electronics: 1.8,
  Appliances: 4.0,
  Clothing: 0.5,
  Furniture: 12.0,
  Other: 1.0,
};

// CO₂ multipliers per classification outcome
const CARBON_MULTIPLIER = {
  resell: 3.5,   // avoids full production cycle
  repair: 2.0,   // avoids partial production
  recycle: 1.2,  // avoids raw material extraction
  discard: 0.0,  // no saving
};

// Waste recovery factor per classification
const WASTE_RECOVERY_FACTOR = {
  resell: 1.0,
  repair: 0.8,
  recycle: 0.5,
  discard: 0.0,
};

// Eco points per classification
const ECO_POINTS = {
  resell: 150,
  repair: 100,
  recycle: 60,
  discard: 0,
};

/**
 * @param {Object} params
 * @param {string} params.classification  - 'resell' | 'repair' | 'recycle' | 'discard'
 * @param {number} params.conditionScore  - 1–5
 * @param {string} params.productCategory - e.g. 'Electronics'
 * @returns {{ wasteSavedKg, carbonSavedKg, ecoPoints, reused }}
 */
function calculateImpact({ classification, conditionScore, productCategory }) {
  const baseWeight = CATEGORY_WEIGHT[productCategory] || CATEGORY_WEIGHT.Other;
  const recoveryFactor = WASTE_RECOVERY_FACTOR[classification] || 0;
  const carbonMultiplier = CARBON_MULTIPLIER[classification] || 0;

  // Condition score nudge: higher score = slightly better recovery
  const conditionBonus = (conditionScore || 3) / 5;

  const wasteSavedKg = +(baseWeight * recoveryFactor * conditionBonus).toFixed(2);
  const carbonSavedKg = +(baseWeight * carbonMultiplier * conditionBonus).toFixed(2);
  const ecoPoints = ECO_POINTS[classification] || 0;
  const reused = ['resell', 'repair'].includes(classification);

  return { wasteSavedKg, carbonSavedKg, ecoPoints, reused };
}

/**
 * Classify returned item based on condition + reason.
 * This is the core decision engine.
 *
 * @param {number} conditionScore - 1–5
 * @param {string} reason         - return reason enum
 * @returns {string} classification
 */
function classifyReturn(conditionScore, reason) {
  if (conditionScore >= 4 && reason === 'unused') return 'resell';
  if (conditionScore >= 4 && reason === 'changed_mind') return 'resell';
  if (conditionScore >= 3) return 'repair';
  if (conditionScore >= 2) return 'recycle';
  return 'discard';
}

/**
 * Map classification to assigned facility.
 * @param {string} classification
 * @returns {string} facility
 */
function routeToFacility(classification) {
  const map = {
    resell: 'warehouse',
    repair: 'repair_center',
    recycle: 'recycling_unit',
    discard: 'waste_management',
  };
  return map[classification] || 'warehouse';
}

module.exports = { calculateImpact, classifyReturn, routeToFacility };
