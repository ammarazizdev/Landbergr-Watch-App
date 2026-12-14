# Crown & Co. — Luxury Watch Store

A full-stack luxury watch e-commerce web app with a product catalog, cart, orders, and an admin panel.

## Screenshots

### Home
![Home](docs/screenshots/home.png)
![Collections](docs/screenshots/home-collection.png)

### Shop
![Shop](docs/screenshots/shop.png)

### Product Detail
![Product Detail](docs/screenshots/product-detail.png)

### Shopping Bag
![Cart](docs/screenshots/cart.png)

### Checkout
![Checkout](docs/screenshots/checkout.png)

### Admin Dashboard
![Admin](docs/screenshots/admin.png)

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, Three.js, Lucide icons
- **Backend:** Node.js, Express, WebSocket
- **Database & Auth:** Supabase
- **Image Uploads:** Cloudinary

## Getting Started

```bash
# Frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run dev
```

Create `backend/.env`:

```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run `backend/database/schema.sql` in Supabase to set up the tables.

## Features

- User sign-up and login
- Browse products and add them to the cart
- Place and track orders
- Admin panel to manage products and orders
- Image uploads through Cloudinary
