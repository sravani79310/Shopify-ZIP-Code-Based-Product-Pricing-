# Shopify ZIP Code Pricing - End-to-End Storefront Execution Guide

This document provides the step-by-step procedures to provision a Shopify Partner sandbox, initialize apps via Shopify CLI, deploy the custom theme extension block to a Dawn theme development store, test regional pricing, and commit the codebase.

---

## 🛠️ Step 1: Create a Shopify Partner Account

A Shopify Partner Account is required to create development stores and register new apps.

1. Go to [partners.shopify.com](https://partners.shopify.com/).
2. Click **Join now**.
3. Create an account using Google, GitHub, or an email address.
4. Fill in the organization details (e.g. business name, role, country).
5. Click **Submit**.

> **Expected Visual Outcome:**  
> You will land on the Shopify Partners Dashboard showing options like *Apps*, *Stores*, *Referrals*, and *Resources* on the left-side navigation bar.

---

## 🏬 Step 2: Create a Shopify Development Store

Development stores are sandbox environments for installing and testing apps.

1. In the Partners Dashboard, click **Stores** in the left sidebar.
2. Click **Add store** ➡️ **Create development store**.
3. Select **Create a store for testing and building**.
4. Enter a **Store name** (e.g. `zip-pricing-demo-store`).
5. Choose the **Developer preview** checkbox (select the latest stable release or checkout extensibility).
6. Under *Data and configurations*, select **Start with test data** (pre-populates products, customers, and orders).
7. Click **Create development store**.

> **Expected Visual Outcome:**  
> Shopify will provision the store (takes 30–60 seconds). Once complete, you will see the Shopify Admin home dashboard for your new store (URL format: `https://admin.shopify.com/store/zip-pricing-demo-store`).

---

## 🖥️ Step 3: Install the Shopify CLI

The Shopify CLI is the unified tool to scaffold, run, and deploy Shopify apps and extensions.

Run the following command globally in your terminal:

```bash
npm install -g @shopify/cli @shopify/theme
```

### Verify Installation
```bash
shopify version
```

> **Expected Output:**  
> `3.60.0` (or higher version string).

---

## 🔑 Step 4: Authenticate & Login to Shopify CLI

Link your terminal session to your Shopify Partner account:

```bash
shopify login
```

> **Expected CLI Output & Action:**  
> 1. A browser window opens automatically.
> 2. Select the partner account email address you created in Step 1.
> 3. You will see a success page: **"You've logged into Shopify CLI. You can close this tab now."**
> 4. The terminal updates to show: `Logged into partner organization: [Your Partner Org]`.

---

## 🏗️ Step 5: Scaffold a New Shopify App

We will create a blank app wrapper to hold our extension. Run this in a parent directory of your choice:

```bash
shopify app init
```

### Interactive Prompts & Expected Inputs:
1. **Directory name?** ➡️ `zipcode-pricing-app`
2. **Which template?** ➡️ Select **Start with Remix** (Default, standard boilerplate).
3. **Change directory** to the scaffolded app:
   ```bash
   cd zipcode-pricing-app
   ```

---

## 🚚 Step 6: Create & Migrate the Theme Extension

Now, scaffold the Theme App Extension structure inside the new app directory.

### 1. Scaffold the Extension
Run this command from the `zipcode-pricing-app` directory:
```bash
shopify app generate extension
```

### Interactive Prompts & Expected Inputs:
1. **Type of extension?** ➡️ Select **Theme app extension** (under the "Online Store" section).
2. **Name of extension?** ➡️ Enter `zipcode-pricing`.

> **Expected CLI Output:**  
> Shopify creates the directory `extensions/zipcode-pricing/` containing folders `assets`, `blocks`, and `snippets`.

### 2. Copy Code Files
Copy the custom files from this repository into the newly generated app extension folder structure:

| Source File (Our Workspace) | Target Directory (New App Project) |
| :--- | :--- |
| `extensions/zipcode-pricing/shopify.extension.toml` | `extensions/zipcode-pricing/shopify.extension.toml` |
| `extensions/zipcode-pricing/blocks/zipcode-pricing.liquid` | `extensions/zipcode-pricing/blocks/zipcode-pricing.liquid` |
| `extensions/zipcode-pricing/assets/zipcode-pricing.js` | `extensions/zipcode-pricing/assets/zipcode-pricing.js` |
| `extensions/zipcode-pricing/assets/zipcode-pricing.css` | `extensions/zipcode-pricing/assets/zipcode-pricing.css` |

---

## 🚀 Step 7: Run Development Server & Deploy

### 1. Run Development Server
To link the local assets to your development store in real-time, run:
```bash
shopify app dev
```

### Interactive Prompts:
1. **Do you want to create a new app?** ➡️ Select **Yes, create it**.
2. **App Name?** ➡️ Press Enter to accept `zipcode-pricing-app`.
3. **Select development store?** ➡️ Select your store `zip-pricing-demo-store`.
4. **Update URLs?** ➡️ Select **Yes** (Updates the app's URLs on partners portal automatically).

> **Expected CLI Output:**  
> The CLI spins up a Cloudflare tunnel and local hot-reloader.
> ```text
> ┃ App URL: https://some-tunnel.trycloudflare.com
> ┃ Dev URL: https://admin.shopify.com/store/zip-pricing-demo-store/apps/zip-pricing
> ```

### 2. Deploy the Extension
Deploying registers your extension with the Shopify Partners dashboard and builds version assets. Run:
```bash
shopify app deploy
```
*Confirm release by selecting **Yes, release version**.*

---

## 🔌 Step 8: Install the App into the Development Store

1. Look at the terminal output from running `shopify app dev`.
2. Copy the **App URL** (e.g. `https://some-tunnel.trycloudflare.com` or the admin Dev URL).
3. Open the link in your browser.
4. Click **Install app** on the Shopify installation screen.

> **Expected Visual Outcome:**  
> The app is installed and listed under the **Apps** section in your Shopify admin panel.

---

## 🎨 Step 9: Add the Block to Dawn Theme

1. In the store admin panel (`https://admin.shopify.com/store/zip-pricing-demo-store`), click **Online Store** ➡️ **Themes**.
2. Click **Customize** next to the active Dawn theme.
3. Use the page selector dropdown at the top center, select **Products** ➡️ **Default product**.
4. In the left-side editor panel, click **Add block** under the **Product Information** section.
5. In the Apps section, select **ZIP Code Pricing**.
6. Drag the block directly below the **Price** block.
7. Click the **ZIP Code Pricing** block in the sidebar to configure settings:
   - **API Endpoint URL**: Set to your backend API URL (e.g. `http://localhost:5000/api/pricing` for local testing).
8. Click **Save** in the top right.

---

## 📦 Step 10: Create a Sample Product

If you checked "Start with test data", you will already have products like "The Complete Snowboard". To add a new test product:

1. In the Shopify Admin, click **Products** ➡️ **Add product**.
2. Title: `Test Premium Product`.
3. Set Price to `$1,299.00` (matches the default fallback).
4. Click **Save**.
5. Set the product status to **Active** and ensure it is published to the **Online Store** channel.

---

## 🧪 Step 11: Testing ZIP Code Pricing

Open your product page on the storefront (`https://zip-pricing-demo-store.myshopify.com/products/test-premium-product`) and test the inputs:

### Test Case 1: ZIP `75028`
1. Enter `75028` in the input field.
2. Click **Check Price**.
3. **Expected UI Outcome**: Regional Price updates to `$1,499`. Last Checked badge shows `75028`.
4. **Expected Log**:
   ```json
   {"timestamp":"2026-06-23T15:58:16.184Z","traceId":"[UUID]","level":"INFO","event":"request_received","method":"POST","url":"/api/pricing"}
   ```

### Test Case 2: ZIP `10001`
1. Enter `10001`. Click **Check Price**.
2. **Expected UI Outcome**: Regional Price updates to `$1,699`. Last Checked badge updates to `10001`.

### Test Case 3: ZIP `90210`
1. Enter `90210`. Click **Check Price**.
2. **Expected UI Outcome**: Regional Price updates to `$1,799`. Last Checked badge updates to `90210`.

### Test Case 4: Any other ZIP (e.g. `94103`)
1. Enter `94103`. Click **Check Price**.
2. **Expected UI Outcome**: Regional Price updates to `$1,299`.

---

## 📹 Step 12: Record the Demo Video

1. **Setup**: Have your Shopify storefront product page open on one side of the screen and the backend terminal logs open on the other side.
2. **Format**: Record in MP4 or MOV. Target 1080p, 60fps.
3. **Flow**:
   - **0:00 - 0:30**: Introduce yourself, point to the baseline price, input `75028`, click check price, show the transition loader, and verify the `$1,499` pricing output.
   - **0:30 - 1:00**: Input `10001` to show `$1,699` pricing. Input an invalid ZIP (`abc`) to showcase client-side validation. Refresh the page to show the persistent "Last Checked" local storage cache.
   - **1:00 - 1:45**: Transition to the backend editor, explain the request tracing headers (`X-Request-Id`) and show the stdout structured JSON log messages.
   - **1:45 - 2:30**: Show the Shopify theme editor block customizer panel to show customization settings, and conclude.

---

## 🐙 Step 13: Push the Project to GitHub

Initialize git, add files, commit, and push to a remote repository.

```bash
git init
git add .
git commit -m "feat: initial commit of shopify zipcode pricing project"
git branch -M main
git remote add origin https://github.com/your-username/shopify-zipcode-pricing.git
git push -u origin main
```
