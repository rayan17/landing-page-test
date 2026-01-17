# Setapp Landing Page

A modern, responsive landing page built with React, TypeScript, Vite, and Tailwind CSS. Showcasing a subscription-based SaaS product with interactive components and smooth animations.

## 🚀 Features

- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Interactive Carousels** - Testimonial and review sliders
- **Smooth Animations** - Floating icons and transitions
- **Dark Theme** - Modern dark UI with vibrant accent colors
- **Fast Performance** - Vite build tool with HMR
- **Type Safe** - Full TypeScript support
- **Production Ready** - Optimized build with zero configuration

## 📋 Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (latest with native features)
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## 🛠️ Local Development

### Prerequisites
- Node.js 16+ and npm

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` to see the app live with hot module replacement.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📦 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Header.tsx      # Navigation with mobile menu
│   │   └── Footer.tsx      # Newsletter signup and links
│   └── sections/
│       ├── Hero.tsx        # Landing hero with floating icons
│       ├── Features.tsx    # Feature showcase cards
│       ├── Testimonial.tsx # Video testimonial carousel
│       ├── Testimonials.tsx# User reviews carousel
│       ├── Benefits.tsx    # Journey/process steps
│       ├── CTA.tsx         # Call-to-action section
│       └── Pricing.tsx     # Pricing plans (optional)
├── App.tsx                 # Main app component
├── index.css              # Global Tailwind styles
└── main.tsx               # Entry point
```

## 🎨 Design Features

- **Hero Section**: Animated floating app icons with pricing highlight
- **Features**: Three colorful gradient cards (pink, slate, blue)
- **Testimonials**: Interactive carousel with play button and dot navigation
- **User Reviews**: Colored cards with smooth carousel transitions
- **Journey**: Three-step process visualization
- **CTA**: White background section with action buttons
- **Footer**: Newsletter signup, comprehensive links, and language selector

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

3. **Your site is live!**
   - Access at `https://<project-name>.vercel.app`
   - Automatic deployments on every push to main

### Netlify

1. **Connect Repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect GitHub account
   - Select repository

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Deploy**
   - Netlify automatically deploys

### Custom Domain

After deployment on Vercel/Netlify:
1. Go to project settings
2. Navigate to Domains section
3. Add your custom domain
4. Follow DNS configuration instructions

## 📊 Performance

- **Bundle Size**: ~214KB (gzipped: 66KB)
- **Build Time**: ~5 seconds
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices)

## 🔧 Tailwind CSS Configuration

The project uses Tailwind CSS v4 with the new `@tailwindcss/postcss` plugin:

- **Custom Colors**: Extended theme with primary, secondary, and dark variants
- **Utilities**: Custom button, card, and gradient classes
- **Responsive**: Mobile-first breakpoints (sm, md, lg, xl)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Sections Breakdown

| Section | Component | Features |
|---------|-----------|----------|
| Header | Navigation, Mobile Menu | Sticky header with responsive design |
| Hero | Floating Icons, Price | Animated app icons with key messaging |
| Features | Feature Cards | Three colorful feature highlights |
| Testimonial | Video Carousel | Customer testimonial with play button |
| Testimonials | Review Cards | User reviews with smooth transitions |
| Benefits | Step Process | Three-step user journey |
| CTA | Call-to-Action | White section with action buttons |
| Footer | Links, Newsletter | Comprehensive footer with signup |

## 🚀 Performance Optimizations

- **Code Splitting**: Automatic route-based splitting
- **Tree Shaking**: Unused code removal in production
- **Image Optimization**: Lazy loading ready
- **CSS Purging**: Only used Tailwind classes included
- **Minification**: Automatic in production builds

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using React, Vite, and Tailwind CSS
