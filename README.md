# Renaatus Varam - Luxury Real Estate Landing Page

A modern, fully responsive luxury real estate landing page for **Renaatus Varam** - premium 2 & 3 BHK residences in Kalapatti, Coimbatore. Built with Next.js, React, and Tailwind CSS, optimized for lead generation and conversions.

## 🏡 Project Overview

This is a high-conversion landing page designed specifically for **Renaatus Varam** project. The page features a sleek, modern design with glassmorphism effects, smooth animations, and an intuitive user experience across all devices.

**Project Details:**
- **Location**: Kalapatti, Coimbatore
- **Configurations**: 2BHK (1050-1250 sq.ft) & 3BHK (1450-1650 sq.ft)
- **Developer**: Renaatus Realty (India)
- **Status**: RERA & CMDA Approved

## ✨ Key Features

- ✅ **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- ✅ **Modern UI/UX** - Glassmorphism effects, smooth animations, and elegant transitions
- ✅ **Hero Image Carousel** - Auto-transitioning banner with 3 stunning project images
- ✅ **Lead Capture Form** - Download Brochure form with 2/3BHK selection
- ✅ **Interactive Components** - Expandable amenities, popup galleries, floor plan zoom
- ✅ **Location Features** - Interactive map with distance calculator
- ✅ **Sticky CTA Bar** - Always-visible call-to-action buttons
- ✅ **Smooth Navigation** - Scroll-based navigation with section anchors
- ✅ **Mobile Menu** - Slide-in panel menu with modern design
- ✅ **SEO Optimized** - Proper meta tags and semantic HTML

## 📦 Technology Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Deployment**: Vercel (recommended)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download the project**:
   ```bash
   cd renaatus_varam
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
renaatus_varam/
├── components/
│   ├── Navbar.js                  # Navigation bar with mobile menu
│   ├── Hero.js                    # Hero section with image carousel
│   ├── AboutRenaatusSection.js    # About Renaatus (Company)
│   ├── AboutVaramSection.js       # About Varam (Project)
│   ├── FloorPlansSection.js       # Floor plans with popup viewer
│   ├── FloorPlanPopup.js          # Floor plan zoom popup
│   ├── AmenitiesSection.js        # Expandable amenities list
│   ├── GallerySection.js          # Project gallery
│   ├── GalleryPopup.js            # Gallery popup viewer
│   ├── PricingSection.js          # Special launch offers
│   ├── ProjectUSP.js              # Why Varam section
│   ├── LocationSection.js         # Location & map
│   ├── DistanceCalculator.js      # Distance calculator popup
│   ├── TrustBar.js                # Trust indicators (currently empty)
│   ├── FAQSection.js              # Frequently asked questions
│   ├── FinalCTASection.js         # Final call-to-action
│   ├── StickyCTABar.js            # Fixed bottom CTA bar
│   ├── Footer.js                  # Footer with contact info
│   ├── DownloadBrochureForm.js    # Brochure download form popup
│   └── LuxuryResidence.js         # Main layout component
├── pages/
│   ├── _app.js                    # Next.js app wrapper
│   ├── _document.js               # Document with fonts
│   ├── _error.js                  # Error page
│   ├── index.js                   # Home page
│   └── api/
│       └── send-brochure.js       # API endpoint (ready for Wati integration)
├── styles/
│   └── global.css                 # Global styles & animations
├── public/
│   ├── logo.jpeg                  # Renaatus Varam logo
│   └── varam_logo.svg             # SVG logo variant
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── next.config.js                 # Next.js configuration
└── package.json                   # Dependencies
```

## 🎨 Design System

### Color Palette

The project uses a luxury color scheme defined in `tailwind.config.js`:

- **Luxury Gold**: `#D4AF37` - Primary accent color
- **Luxury Brown**: `#3C2414` - Primary text and backgrounds
- **Luxury Cream**: `#F5F5DC` - Light backgrounds
- **Luxury Dark**: `#2C1810` - Dark sections

### Typography

- **Headings**: Playfair Display (serif) - Elegant, luxury feel
- **Body Text**: Inter (sans-serif) - Clean, modern, readable
- **Default Alignment**: Justified text throughout

### Design Patterns

- **Glassmorphism**: Backdrop blur effects on cards and overlays
- **Gradient Backgrounds**: Subtle gradients for depth
- **Decorative Graphics**: Gradient circles and patterns
- **Smooth Animations**: Fade, slide, and scale transitions
- **Hover Effects**: Interactive feedback on all clickable elements

## 📱 Page Sections

### 1. Hero Section
- Full-screen image carousel with 3 project images
- Auto-transition every 6 seconds with smooth crossfade
- "Download Brochure" button (desktop: bottom-right, mobile: static bar)
- Responsive text overlays with dynamic positioning

### 2. About Renaatus
- Company information and expertise
- Stats boxes: 20+ Years Experience, 1500+ Homes Delivered, 100% Vastu Compliant
- Modern glassmorphism design with decorative graphics

### 3. About Varam
- Project-specific information
- Image and text layout (text left, image right on desktop)
- 6 feature boxes: RERA, CMDA, Vastu Compliant, 2 & 3 BHK, 10 Mins from Airport, Premium Interiors
- Responsive grid layout

### 4. Floor Plans
- 3 plan types: 2BHK, 3BHK, Premium Units/Penthouse
- Click to view in popup with pinch-to-zoom functionality
- Modern card design with hover effects

### 5. Amenities
- Expandable category list (5 categories)
- 100+ amenities organized by type
- Mobile-optimized scrolling
- Glassmorphism design

### 6. Project Gallery
- 8 image categories with thumbnails
- Click to view category gallery in popup
- "View Full Gallery" option
- Navigation and thumbnail strip in popup

### 7. Special Launch Benefits
- 4 key benefits with icons
- Modern card design with hover effects
- Gradient backgrounds and graphics

### 8. Why Varam
- 4 unique selling propositions
- Large, readable cards
- Scroll-triggered animations

### 9. Location
- Interactive Google Maps embed
- 5 location advantages with icons
- Distance calculator from user's location
- Golden line indicator on hover

### 10. Trust Bar
- Currently empty (content removed as per requirements)

### 11. FAQ
- 8 frequently asked questions
- Expandable accordion design
- Modern glassmorphism cards

### 12. Final CTA
- "Ready to Experience Varam?" section
- Call Sales and WhatsApp buttons
- Decorative graphics and gradients

### 13. Footer
- Logo, address, contact information
- Quick links navigation
- Copyright information
- Modern design with graphics

## 🎯 Key Functionalities

### Download Brochure Form
- **Fields**: Full Name, Mobile Number, BHK Type (2BHK/3BHK)
- **Triggers**: 
  - Desktop: Button on hero banner (bottom-right)
  - Mobile: Button in static bar (bottom)
- **Features**: 
  - Auto-close after 8 seconds if no interaction
  - Click outside to close
  - Success message on submission
  - Form validation

### Mobile Menu
- Slide-in panel from right side
- Curved corners (left side)
- Decorative graphics background
- Smooth animations
- Prevents body scroll when open

### Static CTA Bar
- **Mobile**: Call and Download Brochure buttons (split 50/50)
- **Desktop**: Call Now and WhatsApp buttons (centered)
- Fixed at bottom, always visible

### Interactive Features
- **Floor Plan Popup**: Pinch-to-zoom, pan, reset zoom
- **Gallery Popup**: Navigation arrows, thumbnail strip, keyboard controls
- **Distance Calculator**: Geolocation API, Haversine formula, Google Maps directions

## 🔧 Configuration

### Environment Variables (Optional)

Currently, the Wati API integration is prepared but not active. To enable it in the future:

Create a `.env.local` file:
```env
WATI_URL=https://api.wati.io
WATI_TOKEN=your_wati_api_token_here
BROCHURE_URL=https://your-domain.com/brochure.pdf
```

### Image Sources

All project images are loaded from:
- `https://api-in.renaatus.com/api/images/`

Logo images:
- `/logo.jpeg` (main logo)
- `/varam_logo.svg` (SVG variant)

### Contact Information

Update contact details in:
- `components/Footer.js`
- `components/StickyCTABar.js`
- `components/FinalCTASection.js`

Current defaults:
- **Phone**: +91 9500444222
- **Email**: hello@renaatus.com
- **Address**: #32, Palakaatu Thottam Road, Ratnagiri Nagar, Vilankurichi, Coimbatore - 641035

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sm)
- **Tablet**: 768px - 1024px (md)
- **Desktop**: > 1024px (lg, xl)

## 🎨 Customization Guide

### Changing Colors

Edit `tailwind.config.js`:
```js
colors: {
  'luxury-gold': '#D4AF37',
  'luxury-brown': '#3C2414',
  // ... add your colors
}
```

### Updating Content

- **Hero Images**: Edit `components/Hero.js` - `heroSlides` array
- **Amenities**: Edit `components/AmenitiesSection.js` - `amenities` object
- **FAQ**: Edit `components/FAQSection.js` - `faqs` array
- **Location Points**: Edit `components/LocationSection.js` - `locationPoints` array

### Adding New Sections

1. Create component in `components/` folder
2. Import in `components/LuxuryResidence.js`
3. Add section in the main layout
4. Add navigation link in `components/Navbar.js`

## 🐛 Troubleshooting

### Images Not Loading
- Check `next.config.js` has correct image domains
- Verify external URLs are accessible
- Check browser console for CORS errors

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version (requires 18+)

### Mobile Menu Issues
- Clear browser cache
- Check z-index conflicts
- Verify CSS animations are loaded

## 📞 Support & Contact

For technical support or questions:
- **Email**: hello@renaatus.com
- **Phone**: +91 9500444222

## 📄 License

Copyright © Renaatus Realty (India) 2025. All Rights Reserved.

---

## 🚀 Quick Commands

```bash
# Development
npm run dev

# Production Build
npm run build
npm start

# Check for issues
npm run build
```

---

**Built with ❤️ for Renaatus Varam**
