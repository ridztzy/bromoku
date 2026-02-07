# BromoBoom - Mount Bromo Tour Website

Modern, SEO-optimized Next.js website for Mount Bromo tour packages with multi-language support and dark mode.

## 🚀 Features

### Core Features

- ✅ **Multi-language Support**: English (default) & Indonesian
- ✅ **Dark/Light Mode**: Theme toggle with light mode as default
- ✅ **Modern UI**: Untitled UI inspired components with Lucide icons
- ✅ **SEO Optimized**: Structured data, metadata, sitemap generation
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Fast Performance**: Next.js 14+ with App Router

### Pages

- Home page with Hero, Services, and Featured Packages
- All Packages listing page
- Individual Package detail pages
- About Us page
- Contact page with form

### Tour Packages Included

1. Ijen Sulfur Miners Tour
2. Private Trip Bromo
3. Surabaya - Bromo - Ijen (3D2N)
4. Surabaya - Bromo - Tumpak Sewu - Ijen (4D3N)

## 🎨 Design

- **Primary Color**: Orange (#ea580c, #f97316) representing adventure/tour theme
- **Typography**: Inter font family
- **Icons**: Lucide React icons throughout
- **Animations**: Smooth transitions and fade-in effects

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl
- **Theme**: next-themes
- **Icons**: lucide-react

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌍 Deployment to Vercel

### Step 1: Prepare Repository

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit - BromoBoom website"

# Push to GitHub
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. Click "Deploy"

### Step 3: Custom Domain (Optional)

1. In Vercel dashboard, go to project settings
2. Navigate to "Domains"
3. Add your custom domain: `bromoboom.com`
4. Follow Vercel's DNS configuration instructions

## 🗂️ Project Structure

```
bromoku/
├── app/
│   ├── [locale]/           # Internationalized routes
│   │   ├── layout.tsx      # Locale-specific layout
│   │   ├── page.tsx        # Homepage
│   │   ├── packages/       # Package pages
│   │   ├── about/          # About page
│   │   └── contact/        # Contact page
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/
│   ├── Hero.tsx            # Hero section
│   ├── Navbar.tsx          # Navigation
│   ├── ThemeProvider.tsx   # Theme context
│   ├── ThemeToggle.tsx     # Theme switcher
│   └── LanguageSwitcher.tsx # Language switcher
├── data/
│   └── packages.ts         # Tour package data
├── i18n/
│   ├── routing.ts          # i18n routing config
│   └── request.ts          # i18n request config
├── messages/
│   ├── en.json             # English translations
│   └── id.json             # Indonesian translations
└── middleware.ts           # Next.js middleware for i18n
```

## 🌐 Environment Setup

No environment variables required for basic setup!

## 📱 Features Walkthrough

### Language Switching

- Click the language button (EN/ID) in the navbar
- Dropdown appears with English and Indonesian options
- All content translates instantly

### Theme Toggle

- Click the sun/moon icon in navbar
- Switches between light and dark mode
- Preference saved in browser

### Package Browsing

- Browse featured packages on homepage
- View all packages on /packages page
- Click "View Details" for full itinerary
- See included/excluded items
- Book via contact form

## 🎯 SEO Features

- Dynamic metadata for all pages
- Open Graph tags for social sharing
- Structured data (JSON-LD) - ready for implementation
- Image optimization with Next.js Image
- Semantic HTML structure

## 📄 License

All rights reserved - BromoBoom © 2026

## 🤝 Support

For support, email info@bromoboom.com or contact via WhatsApp.
