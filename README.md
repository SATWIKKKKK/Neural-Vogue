# 🚀 Neural Vogue - AI-Powered Virtual Try-On

Neural Vogue is a cutting-edge virtual try-on application that uses body measurements to provide accurate fit predictions and size recommendations for clothing. Built with Next.js 16, React 19, and Tailwind CSS v4.

## ✨ Features

- **Virtual Try-On**: Upload your photo and see how clothes fit
- **Smart Fit Prediction**: AI-powered size recommendations based on body measurements
- **Real-time Analysis**: Instant fit accuracy and comfort level predictions
- **Futuristic UI**: Neon-themed, cyberpunk-inspired interface with smooth animations
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Multiple Outfit Types**: Support for T-shirts, Hoodies, and Formal Shirts

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **Frontend**: React 19.2.3, TypeScript 5
- **Styling**: Tailwind CSS v4.1.18
- **Animations**: Framer Motion
- **Backend**: Next.js API Routes
- **Deployment Ready**: Vercel-optimized

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 20+ (LTS recommended)
- npm 10+ or yarn 1.22+

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/SATWIKKKKK/Neural-Vogue.git
cd Neural-Vogue/neural-vogue
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### 4. Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📁 Project Structure

```
neural-vogue/
├── src/
│   └── app/
│       ├── api/
│       │   ├── health/          # Health check endpoint
│       │   │   └── route.ts
│       │   └── recommend/       # Fit recommendation API
│       │       └── route.ts
│       ├── components/
│       │   ├── AvatarPreview.tsx    # User photo preview
│       │   ├── FitCard.tsx          # Fit prediction display
│       │   ├── FloatingInput.tsx    # Animated input fields
│       │   ├── Navbar.tsx           # Navigation bar
│       │   └── OutfitCarousel.tsx   # Outfit selector
│       ├── globals.css          # Global styles & CSS variables
│       ├── layout.tsx           # Root layout
│       └── page.tsx             # Main page
├── public/                      # Static assets
├── eslint.config.mjs           # ESLint configuration
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🔌 API Endpoints

### POST `/api/recommend`

Get fit recommendations based on body measurements.

**Request Body:**
```json
{
  "height": "175",      // cm
  "weight": "70",       // kg
  "shoulder": "45",     // cm
  "chest": "95",        // cm
  "waist": "80",        // cm
  "outfit": 0           // 0: T-Shirt, 1: Hoodie, 2: Formal Shirt
}
```

**Response:**
```json
{
  "size": "M",
  "accuracy": "95%",
  "comfort": "Excellent"
}
```

### GET `/api/health`

Check API server status.

**Response:**
```json
{
  "status": "ok",
  "message": "Neural Vogue API is running",
  "timestamp": "2026-01-14T12:00:00.000Z",
  "version": "1.0.0"
}
```

## 🎨 Customization

### Color Scheme

The app uses a custom neon color palette defined in `globals.css`:
- **Neon Cyan**: `#00d4ff` - Primary accent
- **Neon Magenta**: `#ff006e` - Secondary accent
- **Neon Purple**: `#b537f2` - Tertiary accent
- **Neural Dark**: `#0f0a1a` - Background
- **Neural Navy**: `#1a1027` - Secondary background

### Size Chart

Size recommendations are based on standard measurements (in cm):
- **XS**: Chest 81-86, Waist 66-71, Shoulder 40-42
- **S**: Chest 86-91, Waist 71-76, Shoulder 42-44
- **M**: Chest 91-97, Waist 76-81, Shoulder 44-46
- **L**: Chest 97-102, Waist 81-86, Shoulder 46-48
- **XL**: Chest 102-107, Waist 86-91, Shoulder 48-50
- **XXL**: Chest 107-112, Waist 91-97, Shoulder 50-52

## 🧪 Testing

Test the API endpoints:

```bash
# Health check
curl http://localhost:3000/api/health

# Fit recommendation
curl -X POST http://localhost:3000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "height": "175",
    "weight": "70",
    "shoulder": "45",
    "chest": "95",
    "waist": "80",
    "outfit": 0
  }'
```

## 🚢 Deployment

### Deploy on Vercel

The easiest way to deploy Neural Vogue is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure build settings
4. Deploy! ✨

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SATWIKKKKK/Neural-Vogue)

## 📝 Development Notes

- The project uses Next.js App Router (not Pages Router)
- All components are client-side rendered (`"use client"`)
- Tailwind CSS v4 uses `bg-linear-*` instead of `bg-gradient-*`
- Path aliases are configured: `@/*` → `./src/*`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Deployed on [Vercel](https://vercel.com)

---

Made with ❤️ by [SATWIKKKKK](https://github.com/SATWIKKKKK)
