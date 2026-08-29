# AURA MENSWEAR — Men's Fashion E-Commerce Website
### Project Documentation

## 1. What this is
A complete front-end e-commerce site for **AURA MENSWEAR**, a men's streetwear brand designed and shipped from India. Built to spec: orange/black/white theme, hero banner, featured products, category browsing, new arrivals, best sellers, promo sections, a filterable shop page, a full single-product page with variations, a working cart, and a full checkout → order confirmation flow — all priced in ₹ (INR) with India-specific shipping, address fields, and payment methods (UPI / Razorpay / Cash on Delivery).

It's built as static HTML/CSS/JS — no build tools, no framework, no server required. This means it deploys instantly and reliably on **GitHub Pages** with zero configuration beyond enabling Pages in the repo settings.

## 2. Files
| File | Purpose |
|---|---|
| `index.html` | Homepage — hero, categories, new arrivals, promo, best sellers, newsletter |
| `shop.html` | Shop grid with category/size/colour/price filters, search, sort |
| `product.html` | Single product page — gallery, size/colour variations, qty, add to cart, buy now, tabs, reviews, related products |
| `cart.html` | Cart — quantity update, remove item, coupon (`AURA20`), totals |
| `checkout.html` | Checkout — contact, India shipping/billing address, payment method, order summary |
| `thankyou.html` | Order confirmation page with generated order number and total |
| `style.css` | Shared design system (colours, type, components) |
| `script.js` | Shared cart state, header, mobile nav, newsletter |
| `products-data.js` | Product catalogue (16 products across 4 categories) |

## 3. Design system
- **Colours:** Jet black `#0D0D0D`, ignition orange `#FF4D1C`, bone white `#F7F4EF`, slate grey `#8A8680`, charcoal `#1A1A1A`
- **Typography:** "Anton" (condensed display) for headings, "Inter" for body/UI text
- **Signature element:** A diagonal orange "cut" motif in the logo and hero
- Fully responsive across desktop, tablet, and mobile

## 4. India-specific details
- All prices in ₹ (INR)
- Free shipping threshold: orders over ₹1999, pan-India delivery
- Payment methods: UPI / Cards / Netbanking via Razorpay, and Cash on Delivery
- Checkout address fields: House/street, Landmark, City, State, PIN Code, Country (defaults to India)
- Sample address placeholders use Indian cities (Chennai, Tamil Nadu)

## 5. How to deploy this for free (GitHub Pages)
1. Create a new **public** GitHub repository.
2. Upload all files in this folder to the repository root (not inside a subfolder) — `index.html`, `style.css`, `script.js`, `products-data.js`, and the other `.html` pages.
3. Go to the repo's **Settings → Pages**.
4. Under **Source**, choose **"Deploy from a branch"**.
5. Set **Branch** to `main` and **Folder** to `/ (root)`, then click **Save**.
6. Wait 1–2 minutes, refresh the Pages settings screen — your live link will appear as:
   `https://<your-username>.github.io/<repo-name>/`
7. Leave the **Custom domain** field empty unless you own and have configured a real domain — entering a domain you don't own will show a permanent "DNS check unsuccessful" error and the site will not be reachable at that address.

## 6. Mapping this prototype to a real WordPress + WooCommerce store
If you later want this running as a true WordPress + WooCommerce install (server-rendered, real database, real order processing):

1. **Theme:** Astra (free, lightweight, WooCommerce-ready).
2. **Plugins:** WooCommerce (core store), Elementor (homepage layout), WooCommerce Product Variation Swatches (colour/size swatches), Yoast SEO, WP Fastest Cache, YITH Buy Now Button.
3. **Colours & fonts:** Enter the hex values above under Appearance → Customize → Colors/Typography.
4. **Categories:** Create the 4 product categories (Polo T-Shirts, Hoodies, Round Neck T-Shirts, Drop Shoulder T-Shirts) under Products → Categories.
5. **Products:** Recreate the 16 products from `products-data.js` as Variable Products, with Size and Colour attributes used for variations.
6. **Payments:** Enable Razorpay (India's most common WooCommerce gateway) and Cash on Delivery under WooCommerce → Settings → Payments.
7. **Shipping:** Set a flat-rate zone for India with free shipping over ₹1999, matching this prototype.
8. **Custom CSS:** Copy the relevant rules from `style.css` into Appearance → Customize → Additional CSS.

## 7. E-commerce functionality demonstrated
- Category browsing and filtering (category, size, colour, price range, search, sort)
- Product variations (size + colour) with live price/gallery updates
- Cart: add, update quantity, remove, apply coupon (`AURA20` = 20% off), free shipping over ₹1999
- Checkout: contact info, India shipping/billing address (with "same as shipping" toggle), payment method selection (UPI/Cards/Netbanking or COD)
- Order confirmation with a generated order number, item count, and total

## 8. Custom CSS/JS notes
- All styling is in `style.css`, organized by section (header, hero, categories, product grid, cart, checkout, footer) with CSS custom properties (`:root`) for the colour system.
- `script.js` holds a shared in-memory cart object used across all pages (cart state resets on full page reload in this prototype — a live WooCommerce install persists this server-side/in the database instead).
- Filtering, tabs, quantity steppers, and the coupon check in `shop.html`/`cart.html`/`product.html` are vanilla JavaScript, no framework dependencies.
