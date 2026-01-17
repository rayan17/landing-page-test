# Vercel Deployment

## Prerequisites

- GitHub account
- Vercel account (free at vercel.com)

## Deployment Steps

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Setapp landing page"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect Vite + React configuration
   - Click "Deploy"

3. **Environment Setup**
   - No environment variables needed for this project
   - Build settings are auto-configured

## Live Deployment

Your site will be live at: `https://<project-name>.vercel.app`

## Custom Domain

To add a custom domain:

1. Go to project settings in Vercel
2. Navigate to "Domains"
3. Add your domain and follow DNS setup instructions

## Automatic Deployments

Every push to main branch will trigger a new deployment automatically.
