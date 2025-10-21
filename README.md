# 🛍️ Maharaja Collection - Premium Indian E-Commerce Website

A fully functional, premium e-commerce website tailored for the Indian market, built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 Premium Design
- Modern, responsive UI with elegant purple and gold color scheme
- Beautiful typography using Inter and Playfair Display fonts
- Smooth animations and transitions
- Mobile-first design approach

### 🛒 E-Commerce Functionality
- **Product Catalog**: Browse 500+ premium Indian ethnic wear and accessories
- **Advanced Filtering**: Filter by category, price range, and ratings
- **Shopping Cart**: Persistent cart with local storage
- **Product Details**: Detailed product pages with multiple tabs
- **Wishlist**: Save favorite items for later
- **User Account**: Profile management and order tracking

### 💳 Indian Market Features
- **Multiple Payment Options**:
  - UPI (Google Pay, PhonePe, Paytm)
  - Credit/Debit Cards
  - Net Banking
  - Cash on Delivery (COD)
- **Indian Currency**: All prices in INR (₹)
- **Indian States**: State selection in checkout
- **Free Shipping**: On orders above ₹999
- **COD Available**: Pay on delivery option

### 🚀 Technical Features
- **Next.js 14**: Latest features with App Router
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling
- **SEO Optimized**: Meta tags and semantic HTML
- **Responsive**: Works on all devices
- **Performance**: Optimized images and code splitting
- **Accessibility**: WCAG compliant

## 📁 Project Structure

```
├── app/
│   ├── components/         # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ProductCard.tsx
│   ├── context/           # React context
│   │   └── CartContext.tsx
│   ├── data/              # Product data
│   │   └── products.ts
│   ├── products/          # Product pages
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── account/           # User account
│   ├── wishlist/          # Wishlist page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── types.ts           # TypeScript types
├── public/                # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Pages

### Home Page (`/`)
- Hero section with call-to-action
- Featured products showcase
- Category browsing
- Trust badges and features
- Newsletter subscription

### Products Page (`/products`)
- Complete product catalog
- Category filters
- Price range filter
- Sort options (price, rating, newest)
- Grid/List view toggle

### Product Detail Page (`/products/[id]`)
- High-quality product images
- Detailed descriptions
- Size selection
- Quantity selector
- Add to cart functionality
- Related products
- Customer reviews

### Shopping Cart (`/cart`)
- Cart items management
- Quantity controls
- Remove items
- Order summary
- Coupon code application
- Shipping calculation

### Checkout Page (`/checkout`)
- Contact information form
- Delivery address
- Indian payment methods
- Order summary
- Secure payment indication

### Account Page (`/account`)
- Profile management
- Order history
- Wishlist
- Settings
- Notifications preferences

## 🎨 Design System

### Colors
- **Primary**: Purple (#c026d3 to #a21caf)
- **Secondary**: Gold (#f59e0b to #d97706)
- **Background**: Light gray (#f9fafb)

### Typography
- **Headings**: Playfair Display
- **Body**: Inter

### Components
- Reusable button styles (primary, secondary, outline)
- Card components
- Input fields
- Form elements

## 🔒 Security Features
- 256-bit encryption indication
- Secure checkout process
- Input validation
- TypeScript for type safety

## 📱 Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface
- Optimized for Indian mobile users

## 🌟 Product Categories
- Ethnic Wear
- Bridal Wear
- Jewelry
- Accessories
- Footwear
- Mens Wear

## 💎 Premium Features
- Authentic Indian products
- Handcrafted items
- Traditional designs
- Premium quality assurance
- 7-day return policy
- 24/7 customer support

## 🚀 Performance
- Image optimization with Next.js Image
- Code splitting
- Lazy loading
- Optimized bundle size
- Fast page loads

## 📦 Dependencies
- **next**: 14.2.5
- **react**: 18.3.1
- **react-dom**: 18.3.1
- **react-icons**: 5.2.1
- **lucide-react**: 0.400.0
- **typescript**: 5.5.3
- **tailwindcss**: 3.4.4

## 🎯 Target Audience
- Indian consumers
- Fashion enthusiasts
- Traditional wear shoppers
- Premium product seekers
- Mobile shoppers

## 📞 Support
For any issues or questions, please contact:
- Email: support@maharajacollection.in
- Phone: +91 123 456 7890

## 📄 License
This project is created for demonstration purposes.

## 🙏 Acknowledgments
- Images from Unsplash
- Icons from React Icons
- Fonts from Google Fonts

---

**Built with ❤️ for the Indian Market**
