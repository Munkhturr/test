# Vercel Deployment Guide

## Prerequisites
- Vercel account (https://vercel.com)
- GitHub repository with this code
- Railway backend deployed (get the URL)

## Step 1: Import Project to Vercel

1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository (`Enkh finance` folder)
4. Vercel will auto-detect it as a Vite project

## Step 2: Configure Build Settings

Vercel should auto-detect these settings:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Step 3: Set Environment Variables

In the "Environment Variables" section, add:

```bash
VITE_STRAPI_URL=https://YOUR_RAILWAY_URL.up.railway.app
```

**IMPORTANT**: Replace `YOUR_RAILWAY_URL` with your actual Railway backend URL.

Example:
```bash
VITE_STRAPI_URL=https://enkh-finance-backend-production.up.railway.app
```

## Step 4: Deploy

1. Click "Deploy"
2. Wait for build (~2 minutes)
3. You'll get a URL like: `https://enkh-finance.vercel.app`

## Step 5: Update Railway CORS

Now that you have your Vercel URL, update Railway:

1. Go to Railway → Your Strapi service → Variables
2. Update `ALLOWED_HOSTS` to include your Vercel domain:

```bash
ALLOWED_HOSTS=https://enkh-finance.vercel.app,https://enkh-finance-backend-production.up.railway.app
```

3. Save and wait for Railway to redeploy

## Step 6: Add Custom Domain (Optional)

In Vercel:

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `enkhfinance.mn`)
3. Follow DNS configuration instructions
4. Don't forget to add custom domain to Railway's `ALLOWED_HOSTS`

## Step 7: Test Deployment

Visit your Vercel URL and test:

1. ✅ Home page loads
2. ✅ News articles show (fetched from Railway)
3. ✅ Loan products load
4. ✅ Language switching works
5. ✅ Loan application form submits

## Troubleshooting

### API calls fail (404/CORS errors)

**Check VITE_STRAPI_URL:**
```bash
# In Vercel dashboard, verify the env var is set correctly
# NO trailing slash!
VITE_STRAPI_URL=https://your-backend.up.railway.app
```

**Check Railway CORS:**
```bash
# In Railway, make sure ALLOWED_HOSTS includes your Vercel domain
ALLOWED_HOSTS=https://your-app.vercel.app,https://backend.up.railway.app
```

### News/Loan products not loading

1. Check Railway backend is running
2. Test API directly: `https://YOUR_RAILWAY_URL/api/loan-products?locale=mn`
3. Check browser console for errors
4. Verify Strapi public permissions are set

### Images not loading

1. Upload images to Strapi admin
2. Check Strapi media upload permissions
3. Verify image URLs in browser network tab

## Environment Variables Reference

### Vercel (Frontend)
```bash
VITE_STRAPI_URL=https://your-railway-url.up.railway.app
```

### Railway (Backend)
```bash
NODE_ENV=production
DATABASE_CLIENT=postgres
DATABASE_URL=<auto-provided>
APP_KEYS=<generated>
API_TOKEN_SALT=<generated>
ADMIN_JWT_SECRET=<generated>
TRANSFER_TOKEN_SALT=<generated>
JWT_SECRET=<generated>
ADMIN_PATH=/admin
ALLOWED_HOSTS=https://your-vercel-app.vercel.app,https://your-railway.up.railway.app
```

## Production Checklist

- [ ] Backend deployed to Railway
- [ ] PostgreSQL database added
- [ ] All Railway env vars set
- [ ] Strapi admin account created
- [ ] Public permissions configured
- [ ] Loan products uploaded
- [ ] News articles uploaded
- [ ] Frontend deployed to Vercel
- [ ] VITE_STRAPI_URL set in Vercel
- [ ] Railway CORS updated with Vercel URL
- [ ] Test all features on production
- [ ] Custom domain configured (optional)
