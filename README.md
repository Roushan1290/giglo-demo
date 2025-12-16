# Giglo - Hyperlocal Gig Marketplace

![Giglo Logo](https://img.shields.io/badge/Giglo-Production%20Ready-orange?style=for-the-badge)

A production-ready, hyperlocal gig marketplace connecting India's informal workforce with customers needing everyday services. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### Customer Features
- **Instant Worker Discovery** - Find verified local workers in minutes
- **Smart Filtering** - Filter by skill level, rating, price, and distance
- **Post Custom Tasks** - Create custom gig requests with budget and scheduling
- **Real-time Matching** - Get matched with nearby available workers
- **Skill Verification** - AI-powered skill badges (Beginner to Expert)
- **Ratings & Reviews** - Transparent feedback system
- **Emergency Requests** - Priority matching for urgent needs
- **Dashboard** - Track active and completed gigs
- **Saved Workers** - Save favorite workers for future bookings

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom glassmorphism design
- **Responsive Design** - Mobile-first approach
- **Geolocation** - Distance-based worker discovery
- **localStorage** - User session persistence
- **SEO Optimized** - Meta tags and semantic HTML
- **Performance** - Optimized images and lazy loading

## 📋 Prerequisites

- Node.js 18+ and npm
- Google Maps API Key (optional, for full map features)

## 🛠️ Installation

1. **Clone or navigate to the project directory**
```bash
cd "c:\Users\Md Rojid Alam\Downloads\giglo project"
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Copy the example env file
copy .env.example .env.local

# Edit .env.local and add your Google Maps API key
# NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Google Maps API Setup (Optional)

For full worker discovery features with maps:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
   - Geolocation API
4. Create credentials (API Key)
5. Add the API key to `.env.local`

**Note:** The app works without Google Maps API, but map features will be limited.

## 📁 Project Structure

```
giglo-project/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Landing page
│   ├── find-workers/        # Worker discovery
│   ├── post-task/           # Task posting
│   ├── dashboard/           # Customer dashboard
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── home/                # Landing page sections
│   ├── workers/             # Worker-related components
│   ├── dashboard/           # Dashboard components
│   ├── auth/                # Authentication modals
│   └── layout/              # Header & Footer
├── contexts/                # React contexts
│   └── AuthContext.tsx      # Authentication state
├── hooks/                   # Custom React hooks
├── types/                   # TypeScript type definitions
├── data/                    # Mock data
├── constants/               # App constants
└── public/                  # Static assets
```

## 🎨 Design System

### Colors
- **Primary Orange**: #F59E0B (from Giglo logo)
- **Primary Gray**: #4A5568 (from Giglo logo)
- **Gradients**: Orange to lighter orange
- **Glassmorphism**: Frosted glass effects throughout

### Components
- Glassmorphic cards with backdrop blur
- Smooth animations and transitions
- Gradient buttons with hover effects
- Responsive grid layouts
- Custom scrollbars

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server at localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🔌 Backend Integration

This is currently a **frontend-only** application with mock data. To integrate with your backend:

### API Endpoints Needed

```typescript
// Authentication
POST /api/auth/login
POST /api/auth/signup
POST /api/auth/logout

// Workers
GET /api/workers?lat=&lng=&category=&...
GET /api/workers/:id

// Gigs
POST /api/gigs
GET /api/gigs
GET /api/gigs/:id
PATCH /api/gigs/:id

// Reviews
POST /api/reviews
GET /api/reviews?workerId=
```

### Integration Points

1. **Update `contexts/AuthContext.tsx`**
   - Replace mock login/signup with API calls

2. **Update `app/find-workers/page.tsx`**
   - Replace `MOCK_WORKERS` with API fetch

3. **Update `app/post-task/page.tsx`**
   - Replace mock submission with API call

4. **Update `app/dashboard/page.tsx`**
   - Replace `MOCK_GIGS` with API fetch

## 📱 Features Roadmap

### Phase 1 (Current)
- ✅ Landing page
- ✅ Worker discovery
- ✅ Task posting
- ✅ Customer dashboard
- ✅ Authentication UI

### Phase 2 (Backend Integration)
- [ ] Real authentication
- [ ] Database integration
- [ ] Payment gateway
- [ ] Real-time notifications
- [ ] Chat system

### Phase 3 (Advanced Features)
- [ ] Worker mobile app
- [ ] AI matching algorithm
- [ ] Subscription plans
- [ ] Analytics dashboard
- [ ] Multi-language support

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript errors
```bash
# Run type check
npm run type-check
```

## 📄 License

This project is proprietary software for Giglo.

## 👥 Team

- **Md. Roushan Alam** - CEO & Co-Founder
- **Nikhil Nigam** - Founder & CTO

## 🤝 Contributing

This is a private project. For internal development guidelines, please refer to the team documentation.

## 📞 Support

For support, email support@giglo.in or call +91 1800-GIGLO-00

---

**Built with ❤️ for India's informal workforce**
