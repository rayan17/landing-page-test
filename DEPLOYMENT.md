# Deployment Guide

This guide covers deploying your Setapp landing page to Vercel or Netlify with zero configuration.

## Prerequisites

- GitHub account (free at github.com)
- Vercel or Netlify account (free tier available)
- Your code pushed to GitHub

## 🚀 Option 1: Deploy on Vercel (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize git (if not done already)
git init

# Add your GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

### Step 2: Create Vercel Account

1. Go to https://vercel.com/signup
2. Click "Continue with GitHub"
3. Authorize Vercel access to your GitHub account

### Step 3: Deploy Project

1. Visit https://vercel.com/new
2. Click "Import Git Repository"
3. Paste your GitHub repository URL
4. Vercel will auto-detect the Vite configuration
5. Click "Deploy"

### Step 4: Access Your Site

Your site will be live at: `https://<project-name>.vercel.app`

**Features:**

- ✅ Automatic deployments on every push to main
- ✅ Preview deployments for pull requests
- ✅ Free SSL certificate
- ✅ Global CDN
- ✅ Zero configuration needed

### Step 5 (Optional): Add Custom Domain

1. Go to your project dashboard on Vercel
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter your domain name
5. Follow DNS configuration instructions
6. Your site will be available at your custom domain

## 🚀 Option 2: Deploy on Netlify

### Step 1: Push to GitHub

Same as Vercel (see above)

### Step 2: Create Netlify Account

1. Go to https://app.netlify.com/signup
2. Click "GitHub" to sign up with GitHub
3. Authorize Netlify to access your repositories

### Step 3: Deploy Project

1. Click "New site from Git"
2. Select GitHub
3. Choose your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

### Step 4: Access Your Site

Your site will be live at: `https://<random-name>.netlify.app`

**Features:**

- ✅ Automatic deployments on every push
- ✅ Preview deployments
- ✅ Free SSL certificate
- ✅ Global CDN
- ✅ Netlify Forms support (if added)

### Step 5 (Optional): Add Custom Domain

1. Go to your site settings on Netlify
2. Click "Domain settings"
3. Click "Add custom domain"
4. Enter your domain
5. Follow DNS setup instructions

## Environment Variables

This project doesn't require environment variables for basic functionality. If you add them later:

1. Create `.env.local` file locally
2. Add your variables: `VITE_API_URL=https://api.example.com`
3. In Vercel/Netlify dashboard:
   - Go to Project Settings → Environment Variables
   - Add your variables
   - Redeploy

## Monitoring Deployments

### Vercel

- View logs: Project → Deployments → Click deployment → View logs
- Monitor analytics: Project → Analytics
- Manage functions: Project → Functions

### Netlify

- View logs: Project → Deploys → Click deploy → View logs
- Monitor analytics: Project → Analytics
- Check performance: Project → Insights

## Troubleshooting

### Build Fails on Vercel/Netlify

If your build fails:

1. **Check Node version**

   ```bash
   node --version  # Should be 16+
   ```

2. **Clear cache and rebuild**
   - Vercel: Settings → Build & Development → Clear cache
   - Netlify: Deploys → Trigger deploy → Clear cache

3. **Check logs for errors**
   - Look for TypeScript errors, missing dependencies
   - Run `npm run build` locally to test

4. **Ensure all files are committed**
   ```bash
   git status
   git add .
   git commit -m "Fix deployment"
   git push
   ```

### Site Shows Blank Page

1. Check browser console for errors (F12)
2. Verify build output: Check deployment logs
3. Test locally: `npm run build && npm run preview`

### Slow Performance

1. **Vercel**: Check Analytics → Insights
2. **Netlify**: Check Performance tab
3. **Both**: Optimize images and lazy load components

## Continuous Deployment (CD)

Both platforms automatically deploy on every push to main:

```bash
# Make changes
git add .
git commit -m "feat: Add new section"
git push origin main

# 🚀 Automatic deployment starts
# ✅ Site updates in ~1 minute
```

## Rollback to Previous Deployment

### Vercel

1. Go to Deployments
2. Find the previous successful deployment
3. Click three dots → "Promote to Production"

### Netlify

1. Go to Deploys
2. Find the previous successful deploy
3. Click "Restore"

## Performance Tips

1. **Monitor bundle size**: Build and check `dist/` size
2. **Use Lighthouse**: Chrome DevTools → Lighthouse tab
3. **Optimize images**: Use modern formats (WebP)
4. **Lazy load components**: Use React.lazy() for large sections

## Adding Analytics

### Vercel Analytics

```typescript
// Already integrated in Vercel deployments
// No configuration needed
```

### Google Analytics

```typescript
// Add to src/main.tsx
import { inject } from "@vercel/analytics";
inject();
```

## Custom Error Pages

Create a `vercel.json` or `netlify.toml` for custom error handling (already configured in this project).

## SSL Certificate

Both Vercel and Netlify provide free SSL certificates:

- ✅ Automatic HTTPS
- ✅ Auto-renewal
- ✅ No additional cost

## Support

- **Vercel Support**: https://vercel.com/support
- **Netlify Support**: https://www.netlify.com/support/
- **GitHub Issues**: Create an issue in your repository

## Next Steps

1. ✅ Deploy to Vercel or Netlify
2. 📊 Monitor performance
3. 🎨 Customize branding
4. 📱 Test on mobile devices
5. 🔍 Add analytics
6. 🌐 Connect custom domain
