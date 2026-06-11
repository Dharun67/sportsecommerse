# ChampionHub - Sports E-commerce Platform

A professional sports e-commerce website built with Next.js 14, MongoDB, TypeScript, and CSS.

## Features

- 🔐 User Authentication (JWT-based)
- 🛍️ Product Catalog with Categories
- 🔍 Search & Filter Products
- 🛒 Shopping Cart
- 💳 Checkout System
- 📱 Fully Responsive Design
- 🖼️ Optimized Image Loading
- 🎨 Professional UI (Nykaa-inspired)

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, CSS Modules
- **Backend:** Next.js API Routes
- **Database:** MongoDB Atlas
- **Authentication:** JWT + bcrypt
- **Image Optimization:** Next.js Image Component

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Seed Database

Populate your MongoDB database with sample categories and products:

```bash
node seed.js
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js pages
│   ├── api/               # API routes
│   ├── products/          # Product pages
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── login/             # Login page
│   └── signup/            # Signup page
├── components/            # React components
├── lib/                   # Utilities
├── models/                # MongoDB models
├── types/                 # TypeScript types
├── styles/                # CSS modules
└── public/                # Static assets
```

## Available Pages

- `/` - Home page with featured products
- `/products` - All products listing
- `/products/[slug]` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/login` - User login
- `/signup` - User registration

## Database Models

- **User** - Authentication & user data
- **Category** - Product categories
- **Product** - Product information
- **Cart** - Shopping cart items
- **Order** - Order history

## Environment Variables

All environment variables are pre-configured in `.env.local`:

- `DATABASE_URL` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NEXT_PUBLIC_API_URL` - API base URL

## Build for Production

```bash
npm run build
npm start
```

## Key Features Implementation

### Authentication
- JWT token stored in HTTP-only cookies
- Password hashing with bcrypt
- Protected API routes

### Product Management
- Dynamic product pages
- Image optimization
- Stock management
- Discount calculations

### Shopping Cart
- Add/remove items
- Quantity management
- Real-time total calculation

### Responsive Design
- Mobile-first approach
- Professional UI components
- Smooth animations

## Notes

- All product images are loaded from external URLs
- Database connection is optimized with caching
- All data is fetched from MongoDB (no local storage)
- Images are fully optimized with Next.js Image component
