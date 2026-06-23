# Demo Video Script: Shopify ZIP Code Based Pricing App

**Target Duration**: 2 minutes 30 seconds  
**Objective**: Show the app functioning on a live Shopify product page, explain the architecture, walk through the API, and present developer integration options.

---

## 🎬 Part 1: Visual Walkthrough (0:00 - 1:00)

### Visual Action
* Start on a Shopify store product page (e.g. Dawn Theme) with the **ZIP Code Pricing** block visible below or near the main product price.
* Cursor points to the baseline price (e.g. "$1,299.00").
* Type a standard ZIP code: `75028`.
* Click **"Check Price"**.
* Show loading state (the button changes to "Checking...", showing a spinner; inputs are disabled).
* Show success state: The card animates in, displays **"Location Price: $1,499"** in a green/blue styled success bar, and displays a badge showing **"Last Checked: 75028"**.
* Type another ZIP: `10001` and click Check Price. Result: **"$1,699"**.
* Type an invalid ZIP: `123`. Click Check Price. Show instant inline red error badge: **"Invalid ZIP code format. Must be exactly 5 digits."**.
* Refresh page: Point out that the badge persists **"Last Checked: 10001"** due to local storage caching.

### Verbal Script
> "Hello! Today I'm going to demonstrate our Shopify ZIP Code Based Product Pricing Application. 
> Here we are on a standard Shopify product page using the Dawn theme. Notice we have our custom ZIP Code Pricing block installed right under the product details.
> 
> Let's test a local ZIP code. I'll enter `75028` and click 'Check Price'. 
> You'll notice the input and button disable during the flight, showing a clear loading spinner. And there we go! The regional price for `75028` is dynamically returned as `$1,499`.
> 
> If we update this to another target location like `10001`, the engine re-evaluates the price to `$1,699`. 
> Our block handles client-side input validations as well. If I input a 3-digit code like `123`, the app prevents the API call and alerts the user immediately with a validation error. 
> Finally, when I refresh the page, the application remembers the customer's last checked ZIP from `localStorage` to ensure a consistent storefront experience."

---

## 📐 Part 2: Architecture & API Details (1:00 - 1:45)

### Visual Action
* Open the slide or code editor showing the Mermaid diagram inside the `README.md`.
* Highlight the backend server file `app.js` and `validation.js` middleware.
* Perform a local curl request or terminal command showing request/response logs.
* Highlight the console logging JSON format showing `traceId`.

### Verbal Script
> "Now let's review the architecture. The storefront block makes a POST request to our Node/Express backend. 
> The backend operates with five layers: CORS verification, a Request Tracing Middleware that tags every event with a unique UUID, an input validation middleware, the pricing rules controller, and a centralized error handling middleware.
> 
> Let's look at the API payload. The storefront posts a JSON body with the `productId`, `variantId`, and `zipCode`. 
> The API returns a unified, descriptive JSON structure including the matched ZIP code, product ID, evaluated price, and the transaction's unique tracing ID.
> 
> In our server console, you can see our structured JSON logging. Every incoming request, status code, and response duration is printed with its trace ID, making debugging in high-volume production environments extremely simple."

---

## 🎨 Part 3: Shopify Integration & Deployment (1:45 - 2:30)

### Visual Action
* Open the Shopify Customizer UI.
* Click on the "ZIP Code Pricing" app block settings.
* Change the background color using the picker, change the text settings. Point out the "API Endpoint URL" text input.
* Show the `shopify.extension.toml` structure.

### Verbal Script
> "From a merchant's perspective, integration is completely seamless. Built using Online Store 2.0 Theme App Extensions, the block can be dragged and placed anywhere on the product section.
> Merchants can customize the color accents, titles, and placeholders in real time to match their theme's typography and color scheme. They can also point the extension to any hosted environment by changing the API Endpoint URL setting.
> 
> This extension configuration uses `shopify.extension.toml`, making it fully compatible with Shopify CLI 3.x for single-command builds and deployment. 
> The Express backend is configured for easy deployment on Render or Railway, complete with environment variable support. 
> This provides a robust, enterprise-grade, and easily deployable pricing solution for Shopify merchants. Thank you!"
