/**
 * Middleware to validate incoming pricing requests.
 * Enforces schema constraints and includes active trace ID in error responses.
 */
function validatePricingRequest(req, res, next) {
  const { zipCode, productId } = req.body;
  const traceId = req.id;

  // 1. ZIP code is required
  if (zipCode === undefined || zipCode === null || String(zipCode).trim() === '') {
    return res.status(400).json({
      success: false,
      error: "ZIP code is required.",
      traceId: traceId
    });
  }

  const zipStr = String(zipCode).trim();

  // 2. Only 5 digit ZIP codes accepted
  const zipRegex = /^\d{5}$/;
  if (!zipRegex.test(zipStr)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ZIP code format. Must be exactly 5 digits.",
      traceId: traceId
    });
  }

  // 3. Product ID is required
  if (!productId || String(productId).trim() === '') {
    return res.status(400).json({
      success: false,
      error: "Product ID is required.",
      traceId: traceId
    });
  }

  // Save the validated and sanitized attributes
  req.sanitizedZip = zipStr;
  req.sanitizedProductId = String(productId).trim();
  next();
}

module.exports = validatePricingRequest;
