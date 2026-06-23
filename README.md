# Shopify ZIP Code Based Product Pricing Application

A deployable, production-ready Shopify application that enables location-specific product pricing based on a customer's ZIP code on the storefront. Built with Shopify CLI, Online Store 2.0 Theme App Extensions, and a Node.js/Express backend API.

---

## 📐 System Architecture Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Store Customer
    participant FE as Theme App Extension (Liquid/JS/CSS)
    participant BE as Express Backend (Node.js)
    participant PE as Pricing Engine

    Customer->>FE: Opens product page
    Note over FE: Checks localStorage for cached ZIP
    alt Cached ZIP exists
        FE->>Customer: Renders "Last Checked: XXXXX" badge
    end
    
    Customer->>FE: Enters ZIP code & clicks "Check Price"
    Note over FE: Validates format (5-digits) & disables inputs
    FE->>BE: POST /api/pricing (productId, variantId, zipCode)
    
    Note over BE: 1. Injects UUID Tracing ID<br/>2. CORS Verification<br/>3. Validation Check
    BE->>PE: Queries location pricing rules
    PE-->>BE: Evaluates rule: 75028 -> $1499
    
    Note over BE: Writes Structured JSON Log
    BE-->>FE: HTTP 200 JSON Response (success, price, zipCode, productId, traceId)
    Note over FE: Caches ZIP in localStorage & formats price to USD
    FE->>Customer: Dynamically displays regional price in UI
```

---

## 📂 Project Folder Structure

```text
.
├── .gitignore
├── README.md
├── audit_report.md
├── demo-script.md
├── submission-response.md
├── extensions/
│   └── zipcode-pricing/
│       ├── assets/
│       │   ├── zipcode-pricing.css
│       │   └── zipcode-pricing.js
│       ├── blocks/
│       │   └── zipcode-pricing.liquid
│       └── shopify.extension.toml
└── server/
    ├── .env.example
    ├── app.js
    ├── package.json
    ├── controllers/
    │   └── pricingController.js
    ├── middleware/
    │   └── validation.js
    └── routes/
        └── pricing.js
```

---

## 🌐 Backend API Documentation

### 1. **GET** `/api/health`
Returns the status, uptime, and system environment variables for integration monitoring.

#### **Sample Request**
```bash
curl -X GET http://localhost:5000/api/health
```

#### **Sample Response (HTTP 200)**
```json
{
  "success": true,
  "status": "healthy",
  "uptime": 12.345,
  "timestamp": "2026-06-23T15:47:58.000Z",
  "env": "development",
  "traceId": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d"
}
```

---

### 2. **POST** `/api/pricing`
Evaluates the regional pricing rules for a product based on the user's location.

#### **Request Headers**
- `Content-Type`: `application/json`
- `X-Request-Id` (Optional): Custom UUID to propagate client transaction tracing.

#### **Sample Request Body**
```json
{
  "productId": "78203928172",
  "variantId": "43920192817",
  "zipCode": "75028"
}
```

#### **Sample Success Response (HTTP 200)**
```json
{
  "success": true,
  "price": 1499,
  "zipCode": "75028",
  "productId": "78203928172",
  "traceId": "fa4c9958-868d-4f12-9856-fcf9922ff187"
}
```

#### **Sample Validation Failure (HTTP 400)**
```json
{
  "success": false,
  "error": "Invalid ZIP code format. Must be exactly 5 digits.",
  "traceId": "0bc11e3b-d24b-4b10-8b43-26f6345ab3d1"
}
```

---

## ⚡ ZIP Code Pricing Rules

The backend pricing engine evaluates hardcoded location-based price mappings:

| ZIP Code | Regional Price (USD) |
| :--- | :--- |
| **`75028`** | `$1,499` |
| **`10001`** | `$1,699` |
| **`90210`** | `$1,799` |
| **Default** (All other ZIPs) | `$1,299` |

---

## 🚀 Getting Started

### 1. Local Backend Setup

1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
4. Start the backend local development server:
   ```bash
   npm run dev
   ```
   *The server runs on `http://localhost:5000` by default. Request logs are output as structured JSON objects.*

---

### 2. Shopify App & Theme App Extension Installation

#### Step 1: Initialize & Create Shopify App
If starting in a new repository root, link or create your app configuration:
```bash
shopify app create
```
Follow the interactive CLI prompts to select your Partner organization and set an app name.

#### Step 2: Running App & Extension Dev Server
Start the Shopify CLI tunnel and development server. This creates a secure Cloudflare tunnel to expose local components:
```bash
shopify app dev
```
Select your development store when prompted. The CLI automatically updates app configurations and registers your app components.

#### Step 3: Deploy the Extension
When the app extension is ready for production, deploy it to Shopify:
```bash
shopify app deploy
```
This pushes the theme app extension code to your Shopify partner center app distribution pipeline.

---

## 🎨 Adding the Extension to Dawn Theme

1. Log in to your **Shopify Store Admin**.
2. Go to **Online Store** -> **Themes**.
3. Next to the **Dawn** theme, click **Customize**.
4. Navigate to a **Product Page** from the top drop-down menu.
5. In the left sidebar, locate the **Product Information** section.
6. Click **Add block** and under the *Apps* section, select **ZIP Code Pricing**.
7. Drag the block near the standard product price block.
8. Customize the settings in the sidebar:
   - **API Endpoint URL**: Set to your deployed server URL (e.g. `https://your-app.render.com/api/pricing`) or leave as `http://localhost:5000/api/pricing` for local testing.
   - **Widget Title**: e.g., *"Check Local Availability"*
   - **Accent Color** / **Background Color** / **Text Color** to match theme branding.
9. Click **Save** in the top right corner.

---

## ☁️ Deployment Guide

### Deploying the Backend to Render or Railway

#### **Environment Variables**
Ensure you configure the following Environment Variables on your hosting dashboard:
- `PORT` = `10000` (Render default) or custom.
- `NODE_ENV` = `production`
- `ALLOWED_ORIGINS` = `https://your-shopify-store.myshopify.com` (Restricts access to your store storefront).

#### **Render Deployment**
1. Sign in to [Render](https://render.com/) and click **New** -> **Web Service**.
2. Connect your GitHub repository.
3. Set the following options:
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables under the **Environment** tab.
5. Click **Deploy Web Service**.
