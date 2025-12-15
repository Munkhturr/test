# Enkh Finance

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/dreamon2025mn-dotcom/enkh-finance-frontend)

Financial management application built with React, TypeScript, and Vite. Features a modern UI with shadcn/ui components and integrates with a Strapi backend.

**Links:**
- 🎨 [Figma Design](https://www.figma.com/design/O9dcvoSmgN2nhEK3HRH84h/Enkh-finance)
- 🚀 [Production App](https://enkh-finance-frontend.vercel.app) *(update after deployment)*
- 🔧 [Backend API](https://enkh-finance-backend-production.up.railway.app)

## Features

- 🌐 **Multilingual Support** - Mongolian, English, Russian
- 📱 **Responsive Design** - Optimized for all devices
- 💰 **Loan Products** - Consumer, Business, Car, Express loans & Trust services
- 📊 **Interactive Calculators** - Real-time loan payment calculations
- 📝 **Dynamic Applications** - Smart multi-step loan application forms
- 📄 **Document Portal** - Downloadable annual reports and policies
- 🏢 **Company Info** - Complete about us with license information
- 📰 **News & Updates** - Latest financial news and announcements

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Backend**: Strapi (see `src/BACKEND_SETUP.md`)

## Setup

1. **Clone the repository**
   ```bash
   git clone git@github.com:dreamon2025mn-dotcom/enkh-finance-frontend.git
   cd enkh-finance-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Update `.env` with your Strapi backend URL:
   ```
   VITE_STRAPI_URL=http://localhost:1338
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Environment Variables

- `VITE_STRAPI_URL` - Strapi backend API URL (required)
  - Local: `http://localhost:1338`
  - Production: `https://enkh-finance-backend-production.up.railway.app`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # React context providers
├── data/          # Static data and constants
├── services/      # API integration layer
├── utils/         # Utility functions
└── App.tsx        # Main application component
```

## Deployment

### Vercel

This project is configured for Vercel deployment. See `VERCEL_DEPLOY.md` and `vercel.json` for configuration details.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/dreamon2025mn-dotcom/enkh-finance-frontend)

**Important**: Set environment variable in Vercel project settings:
```
VITE_STRAPI_URL=https://enkh-finance-backend-production.up.railway.app
```

## Backend Setup

See `src/BACKEND_SETUP.md` for Strapi backend configuration instructions.

## License

Private
# Trigger redeploy
