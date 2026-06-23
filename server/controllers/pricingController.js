/**
 * Pricing Engine Controller
 * Evaluates ZIP code pricing rules and returns consistent JSON structures.
 */
function getPricing(req, res) {
  const zipCode = req.sanitizedZip;
  const productId = req.sanitizedProductId;
  const traceId = req.id;

  let price;
  switch (zipCode) {
    case '75028':
      price = 1499;
      break;
    case '10001':
      price = 1699;
      break;
    case '90210':
      price = 1799;
      break;
    default:
      price = 1299;
  }

  return res.status(200).json({
    success: true,
    price: price,
    zipCode: zipCode,
    productId: productId,
    traceId: traceId
  });
}

module.exports = {
  getPricing
};
