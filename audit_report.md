# Project Audit Report

This report evaluates the current state of the **Shopify ZIP Code Based Product Pricing Application** against enterprise standards for Shopify app distribution and high-performance backend development.

---

## 🔍 Audit Summary & Gap Analysis

| Category | Status | Details & Identified Gaps |
| :--- | :--- | :--- |
| **Shopify Compatibility** | ⚠️ Needs Work | Extension configuration is functional but lacks deep block settings. Liquid block needs to render the standard store price and last-checked ZIP for context. |
| **API Architecture** | ⚠️ Needs Work | The backend lacks structural request tracing (`x-request-id` headers), structured JSON logging for monitoring, and a dedicated health status endpoint (`/api/health`). |
| **Input Validation** | ⚠️ Needs Work | Validation checks exist but do not feed tracing IDs back to the API response. Validation errors should return consistent JSON models. |
| **Storefront UX** | ❌ Incomplete | The extension needs to display the default product price alongside the regional price, support a "last checked ZIP" badge, disable active inputs, and run smooth loading spinners. |
| **Developer Documentation** | ⚠️ Basic | Missing recruitment-specific artifacts (like the `demo-script.md` and `submission-response.md`) and in-depth request-response JSON samples. |

---

## 🛠️ Detailed Findings & Gaps

### 1. Shopify Theme App Extension Compatibility
* **Liquid variables**: The block is currently fetching the product ID and variant ID. However, to help customers understand the discount or regional price differential, it must display the **Baseline Shopify Storefront Price** (captured via standard Liquid money filters).
* **Last Checked ZIP Cache**: Standard Shopify theme app blocks do not store state across reloads unless cached in client storage. The extension must store the last queried ZIP in `localStorage` and display it in a "Last Checked ZIP" badge for improved user experience.

### 2. Backend Production-Readiness
* **Request Tracing**: High-volume APIs need tracing headers to debug user paths. The application does not generate or propagate a unique request ID (e.g. via `uuid`).
* **Structured Logging**: Standard `console.log` statements are unstructured. Production environments require structured, key-value logging that includes the request path, response code, execution duration, and request tracing ID.
* **CORS Settings**: The CORS configuration is wild (`app.use(cors())`). It should be structured to support configurable store origins and prevent cross-site request forgery.
* **Health Monitoring**: There is a `/health` endpoint, but it is not standard. A standard enterprise API uses a `/api/health` path returning system diagnostics, uptime, and system metadata.
* **Response Consistency**: The `/api/pricing` payload only returns `{ success, price }`. To make it fully self-descriptive and reliable for tracing, it must return the checked `zipCode` and `productId` in the JSON body.

### 3. Front-End UX & Styling
* **Loading State**: The button text transitions to "Checking...", but there is no spinner animation or disabled state for the input field. The input field and button must be locked during API requests to prevent double-submission.
* **Badges & Visual States**: The layout lacks clear colored badges for "Success" vs. "Error" states. Colors should be soft (not raw red/green) and conform to modern design guidelines.
* **Current vs Regional Comparison**: The storefront should show:
  1. *Current Store Price*: (Baseline value of the product).
  2. *Regional Location Price*: (Value returned by backend API).
  3. *Last Checked ZIP Badge*: (Visual status showing which ZIP is currently active).

---

## 🚀 Upgrade Action Plan

To resolve all identified issues, we will perform the following actions:
1. **Upgrading backend packages** to include `uuid` for request tracing.
2. **Refactoring `server/app.js`** to inject a tracing ID, format JSON logs, mount `/api/health`, and handle errors globally.
3. **Updating API responses** to include `zipCode` and `productId`.
4. **Redesigning the Liquid block, JS, and CSS** to show comparative prices, local storage caching, disabled UI states, and premium design patterns.
5. **Generating recruitment deliverables** (`demo-script.md` and `submission-response.md`).
