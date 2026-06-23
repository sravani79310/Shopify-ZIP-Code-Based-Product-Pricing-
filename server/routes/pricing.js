const express = require('express');
const router = express.Router();
const validatePricingRequest = require('../middleware/validation');
const pricingController = require('../controllers/pricingController');

// POST /api/pricing
router.post('/', validatePricingRequest, pricingController.getPricing);

// GET /api/pricing - Usage helper for developers hitting the endpoint in the browser
router.get('/', (req, res) => {
  res.status(405).json({
    success: false,
    error: "Method Not Allowed. This endpoint requires a POST request.",
    usage: {
      method: "POST",
      endpoint: "/api/pricing",
      headers: {
        "Content-Type": "application/json"
      },
      body: {
        productId: "string (required)",
        variantId: "string (optional)",
        zipCode: "string (5 digits, required)"
      }
    },
    traceId: req.id
  });
});

module.exports = router;

