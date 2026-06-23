# Candidate Submission Questionnaire

**Position Applied For**: Senior Shopify App Developer / AI Solutions Engineer  
**Candidate Response Profile**: Shopify ZIP Code Based Product Pricing App Deliverable

---

## ⏱️ Time Taken
- **Audit & Requirements Breakdown**: ~45 minutes
- **Backend API & Middleware Engineering**: ~1.5 hours
- **Theme App Extension Layout, JS, and CSS Refactoring**: ~2 hours
- **Verification, Testing & Script Documentation**: ~1 hour
- **Total Duration**: ~5 hours 15 minutes

---

## 📐 System Architecture Explanation

The application follows a decoupled storefront-backend architecture:

1. **Presentation Layer (Shopify Storefront)**: Renders natively as an Online Store 2.0 app block inside the product detail template. 
2. **Controller/Logic Layer (Vanilla JS Asset)**: Coordinates storefront events, performs local validation, and communicates with the backend via fetch requests. It stores customer state (`localStorage`) to avoid redundant requests.
3. **Transport Layer (HTTPS)**: Structured JSON payloads move over CORS-validated POST calls.
4. **Application Layer (Node.js/Express)**: Mounts request tracing, checks schemas, applies pricing algorithms, handles CORS, and formats system events.
5. **Business Engine (Pricing Rules Controller)**: Dictates regional price mappings based on the client's location code.

---

## 🔗 How Shopify Calls the API

1. When a merchant adds the **ZIP Code Pricing block** to their Dawn theme, Shopify's Liquid engine renders the HTML snippet container on the product page.
2. The block embeds the product ID and first available variant ID inside data attributes (`data-product-id` and `data-variant-id`).
3. The block loads the front-end asset `zipcode-pricing.js` asynchronously.
4. On customer submission, the script extracts the current configuration (product ID, variant ID, and custom API Endpoint URL defined by the merchant in settings).
5. The script issues a cross-origin `POST` fetch request to the backend `/api/pricing` endpoint with the payload:
   ```json
   {
     "productId": "123456789",
     "variantId": "987654321",
     "zipCode": "75028"
   }
   ```
6. The backend validates and processes the request, returning a CORS-approved JSON response that is dynamically processed in the browser.

---

## ⚡ How Pricing Rules Work

The backend pricing engine evaluates mapping rules using a lookup pattern. The logic checks the validated ZIP string:
- If ZIP is `75028` ➡️ returns `$1499`
- If ZIP is `10001` ➡️ returns `$1699`
- If ZIP is `90210` ➡️ returns `$1799`
- For any other valid 5-digit ZIP code ➡️ returns the default rate of `$1299`.

The database or memory lookup is encapsulated in the controller, making it easily replaceable with databases (like PostgreSQL or Redis) in the future.

---

## 🛠️ Technologies Used
- **Backend**: Node.js, Express, Cors, Dotenv, UUID
- **Storefront**: Shopify Liquid (Online Store 2.0 theme framework), Vanilla JavaScript (ES6+), Vanilla CSS3 Custom Properties
- **Development Tooling**: Shopify CLI 3.x, PowerShell

---

## 🧠 Challenges Encountered & Resolutions

### 1. Storefront Cross-Origin Requests (CORS)
- **Challenge**: Standard Shopify storefront domains differ from backend API hosting origins, triggering CORS policy blocks in modern browsers.
- **Resolution**: Implemented configurable Express CORS middleware using the `cors` package. We read an allowed list of origins from environment variables (`ALLOWED_ORIGINS`). This lets merchants restrict API traffic to their specific myshopify.com domains in production.

### 2. High-Volume Request Monitoring
- **Challenge**: Tracking user issues across distributed systems can be difficult without query context.
- **Resolution**: Created a request-tracing middleware. It assigns a unique UUID tracing key to the header `X-Request-Id` for every request. Structured logs are printed as serialized JSON containing this trace ID, the HTTP verb, route, and execution time, enabling easy analysis in logs aggregators like Datadog or Papertrail.

---

## 🚀 Future Improvements

1. **Dynamic Shopify API Sync**: Use the Shopify Admin GraphQL API to dynamically fetch inventory locations and update product pricing from active warehouse locations.
2. **GeoIP Auto-lookup**: Integrate a GeoIP database (like MaxMind) to automatically check the customer's location on page load, pre-populating regional prices before they enter a ZIP code.
3. **Database Integration**: Migrate hardcoded rules to a cloud database (such as MongoDB or Spanner) with a secure admin dashboard, allowing merchants to update rules without editing backend code.
