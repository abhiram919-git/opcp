# OPCP

**Compare Globally. Calculate Locally.**

OPCP is a global shopping price comparison and import cost estimation website. It helps users compare product prices from India, UAE and USA, converts foreign prices into INR, and estimates what it may really cost to bring a product to India.

> This is a front-end project built with HTML, CSS, Bootstrap 5 and a very small amount of plain JavaScript. All prices and exchange rates are **sample data**, and the import estimate is **not a customs quote**.

---

## Features

- **Home page** with a search bar, country selector, category cards, trending products and a "How it works" section
- **Search results page** that filters products by the keyword typed in the search box
- **Comparison page** with a store-wise price table (India, UAE, USA)
- **Import cost calculator** that converts the price to INR and adds shipping and insurance, customs and taxes, and other charges to give an estimated total
- **Login and signup pages** with form validation:
  - Email must end with `@gmail.com`
  - Password must be at least 6 characters
  - Confirm password must match (signup)
  - "Show password" checkbox
- **Categories page** (Mobiles, Laptops, Audio, Gaming)
- **Admin demo page** for managing listings (layout only)
- Responsive design for desktop and mobile

## Tech stack

| Part | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 + Bootstrap 5.3 (CDN) |
| Logic | Plain JavaScript (no frameworks) |

## Project structure

```
opcp/
├── index.html              Home page
├── README.md
├── css/
│   └── style.css           Custom colours and styles
├── js/
│   ├── main.js             Form validation, show password, search filter
│   └── calculator.js       Import cost estimate
├── data/
│   └── rates.js            Sample exchange rates (edit here)
├── images/                 Logo and product photos
├── pages/
│   ├── login.html
│   ├── signup.html
│   ├── results.html
│   ├── compare.html
│   └── categories.html
└── admin/
    └── admin.html          Demo admin screen
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in any browser.

No installation or build step is needed. An internet connection is required once so that Bootstrap can load from the CDN.

## How the import cost is calculated

```
Product value      = foreign price x exchange rate (to INR)
Shipping & insurance = product value x shipping %
Customs / taxes    = (product value + shipping) x customs %
Estimated total    = product value + shipping + customs + other charges
```

The default values are 8% for shipping and insurance and 20% for customs and taxes. You can change both in the calculator on the comparison page. Exchange rates are stored in `data/rates.js`:

```js
const RATES = { INR: 1, AED: 23, USD: 85 };
```

## Current limitations

- Product prices, stores and exchange rates are sample data.
- Login, signup and the admin page only validate and display forms; nothing is saved because there is no backend yet.
- Every "Compare prices" button opens the same sample comparison table, with only the product name changed.
- Customs rules depend on the product type, so the estimate is only an approximation.

## Future scope

- Backend with Node.js, Express and MySQL for real login, products and listings
- Live exchange rates from a currency API
- Wishlist, saved calculations, price history and alerts
- More countries and stores
- Smarter product matching and recommendations

## Product images

The product photos in `images/` are used for demonstration only and belong to their respective owners (Sony, Apple). Replace them with licensed or official press images before any public launch.

## Team

Add your team name and member names here.

## License

Add your license here (for example, MIT).
