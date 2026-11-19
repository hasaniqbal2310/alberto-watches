# Alberto Watch Company — Aptech E-Project

A responsive, luxury-inspired watch-store project built with HTML5, CSS3, Bootstrap 5.3.8, jQuery 3.7.1, JavaScript, JSON, the Geolocation API and browser localStorage.

## Run locally
Double-click `index.html` in the top folder, or run `python -m http.server 8000` in this folder and open `http://localhost:8000`. The product catalogue is embedded in `assets/js/products-data.js`, so no server is required. Bootstrap, jQuery and Google Fonts load from CDNs and need internet.

## Publish on GitHub Pages
1. Create a new repository and upload **all files from this folder** (`index.html` is the only page at the top level; all other pages are inside `pages/`, styles and scripts inside `assets/`).
2. Repository **Settings → Pages → Build from branch → `main` / `(root)` → Save**.
3. Your site opens at `https://<username>.github.io/<repository>/`.
All links are relative, so the site works from a sub-path without changes.

## Contact details
Phone / WhatsApp and email are set once in `assets/js/config.js` (`whatsappNumber`, `phoneDisplay`, `email`) and used in the footer, contact page, WhatsApp buttons and the contact form.

## Main navigation
The top navigation stays simple: Home, Shop, About Us, Login / Sign Up and Cart. Additional Aptech project pages are available from the footer and Sitemap, including product details, categories, technology, gallery, store locator, contact, checkout, order confirmation, support, privacy, terms and shipping/returns.

## Catalogue and images
- There are 20 watch records in `data/products.json`.
- Edit names, categories, prices, descriptions and features in that JSON file.
- Replace watch images at `assets/images/1.jpeg` through `assets/images/20.jpeg`, keeping the same filenames.
- The logo is `assets/images/logo.jpeg`.
- Product cards include **Add to Cart** and **Buy on WhatsApp**.
- Shop search, category filter, maximum-price filter and sorting are included.

## Change the coupon / discount
Open `assets/js/config.js`. You do **not** need a `discount.html` file. Change these settings:

```js
coupon: {
  code: "LEEHAN01", // change this, e.g. to "5570"
  percent: 5,       // change this, e.g. to 2 for 2% off
  active: true,
  minimumOrder: 0
}
```

The voucher card on Home and the checkout voucher field read the same configuration. Customers must enter the configured code at checkout and press **Apply**. The summary shows the discount and revised total. The code can be disabled by setting `active: false`.

## WhatsApp and checkout
- Set `whatsappNumber` in `assets/js/config.js` to the verified business number in international digits-only format, e.g. `923XXXXXXXXX`.
- **Buy on WhatsApp** opens a premium checkout with a selected-watch preview and delivery form.
- Delivery fields include name, Pakistani mobile number, province dropdown (Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan), city, area, full address, optional landmark and optional notes.
- The location button asks for permission only when clicked and attempts to fill a readable address. The customer should check and complete the address.
- Delivery charges are confirmed separately in WhatsApp; they are not silently added as a fixed website rule.
- The browser opens WhatsApp with a prefilled order message; the customer must review and press Send.

## Login / Sign Up limitation
The local demo allows a visitor to create an account and sign in on the same browser. A password hash is stored in browser localStorage, not a server database. This is suitable only for demonstrating a front-end flow and is **not production-grade authentication**. Do not reuse important passwords. A real store needs server-side authentication, HTTPS and secure account storage.

## Other limitations
- No online payment gateway, live inventory database, server-side order system, courier integration or real customer-message delivery is connected.
- Checkout opens WhatsApp; an order is not submitted until the customer sends the message.
- Product images, prices, testimonials and store details in the project are illustrative and should be verified before a real launch.
- Location detection depends on browser permission, HTTPS/localhost and the external address-lookup service.


## Latest visual and catalogue update
- Integrated the 20 supplied watch photographs into the numbered product images.
- Updated demo product prices to a PKR 3,199–3,999 range and refreshed short descriptions.
- Added supplied banner images to the home carousel area. Login page remains banner-free.
- Product prices and product details are demonstration content; verify real stock, brand, and specifications before publishing.
