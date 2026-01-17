# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1. Clone and Install
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
Visit `http://localhost:5173` ✨

### 2. Deploy (Choose One)

#### **Option A: Vercel** (Easiest)
```bash
# 1. Push to GitHub
git push

# 2. Go to vercel.com/new
# 3. Import your GitHub repo
# 4. Click Deploy
# ✅ Live in 1 minute!
```

#### **Option B: Netlify**
```bash
# 1. Push to GitHub
git push

# 2. Go to netlify.com
# 3. Click "New site from Git"
# 4. Select your repo
# ✅ Live in 1 minute!
```

### 3. Add Your Domain
- Vercel: Settings → Domains → Add domain
- Netlify: Domain settings → Add custom domain

## 📁 Project Structure

```
├── src/
│   ├── components/     # Reusable components
│   ├── sections/       # Page sections
│   ├── App.tsx        # Main component
│   └── index.css      # Global styles (Tailwind)
├── package.json       # Dependencies
├── vite.config.ts     # Vite config
├── tailwind.config.js # Tailwind config
└── vercel.json        # Vercel config
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
    }
  }
}
```

### Edit Content
Find the section you want to edit in `src/components/sections/` and update the text, colors, or layout.

### Add New Section
1. Create `src/components/sections/NewSection.tsx`
2. Import in `src/App.tsx`
3. Add to render

## 📝 Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 🌐 Deployment Checklist

- [ ] Push code to GitHub
- [ ] Create Vercel/Netlify account
- [ ] Connect GitHub repository
- [ ] Deploy
- [ ] Add custom domain (optional)
- [ ] Monitor analytics
- [ ] Add Google Analytics (optional)

## ✅ What's Included

✅ React 18 with TypeScript  
✅ Vite build tool  
✅ Tailwind CSS (native)  
✅ Lucide React icons  
✅ Mobile responsive  
✅ Dark theme  
✅ Interactive carousels  
✅ Smooth animations  
✅ Production optimized  
✅ Zero config deployment  

## 🆘 Troubleshooting

### Build fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Dev server won't start
```bash
# Kill any process on port 5173
npx kill-port 5173
npm run dev
```

### Need help?
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment guide
- See [README.md](README.md) for full documentation
- Check browser console (F12) for errors

## 🎯 Next Steps

1. **Customize** the content to match your product
2. **Update colors** in `tailwind.config.js`
3. **Add your analytics** (Google Analytics, Vercel Analytics)
4. **Connect custom domain**
5. **Monitor performance** on Vercel/Netlify dashboards

## 📞 Support Links

- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [Tailwind Docs](https://tailwindcss.com)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
