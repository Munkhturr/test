# Enkh Finance

Financial management application built with React, TypeScript, and Vite. Features a modern UI with shadcn/ui components and integrates with a Strapi backend.

Original design: [Figma](https://www.figma.com/design/O9dcvoSmgN2nhEK3HRH84h/Enkh-finance)

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Backend**: Strapi (see `src/BACKEND_SETUP.md`)

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Enkh finance"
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

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

**Important**: Set `VITE_STRAPI_URL` environment variable in Vercel project settings.

## Backend Setup

See `src/BACKEND_SETUP.md` for Strapi backend configuration instructions.

## License

Private
