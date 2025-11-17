# FRONTEND SETUP GUIDE

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Setup Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
```

### Step 3: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in browser.

## Project Structure

```
frontend/
├── app/                     # Next.js app directory
│   ├── (auth)/             # Auth routes (login, register)
│   ├── dashboard/          # Dashboard pages
│   ├── admin/              # Admin pages
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Providers.tsx   # App providers (Zustand, Toast, etc)
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── BalanceCard.tsx
│   │   ├── OrdersTable.tsx
│   │   └── ...
│   ├── services/           # API services
│   │   └── api.ts          # Axios API client
│   ├── store/              # Zustand stores
│   │   └── authStore.ts    # Authentication store
│   ├── types/              # TypeScript types
│   │   └── index.ts        # Type definitions
│   ├── utils/              # Utility functions
│   ├── globals.css         # Global styles
│   └── layout.css          # Layout styles
├── public/                 # Static assets
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── .env.example
```

## Available npm Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript types
```

## Testing API Endpoints

### Test with curl

```bash
# Register
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"Test123!@#",
    "fullName":"Test User"
  }'

# Login
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"Test123!@#"
  }'
```

## Key Features

✅ **Landing Page**
- Hero section with features
- Call-to-action buttons
- Footer with links

✅ **Authentication**
- Login & Register pages
- Form validation
- JWT token management
- Auto redirect after login

✅ **Dashboard**
- Balance cards (Available, Pending, Earned, Withdrawn)
- Orders table with pagination
- Cashback transactions list
- Quick action buttons

✅ **Affiliate Tools**
- Link converter (Shopee → Affiliate)
- QR code generator
- Copy to clipboard
- Link history

✅ **Wallet & Withdrawal**
- Balance overview
- Withdrawal form
- Transaction history
- Payment methods

✅ **Admin Panel**
- User management
- Cashback approval
- Payment processing
- Reports & analytics

## Styling

Uses **Tailwind CSS** + **DaisyUI** components:

```jsx
// Button
<button className="btn btn-primary">Click me</button>

// Card
<div className="card bg-base-100 shadow-md">
  <div className="card-body">Content</div>
</div>

// Input
<input className="input input-bordered" />

// Badge
<span className="badge badge-primary">New</span>
```

## State Management

Using **Zustand** for auth state:

```typescript
import authStore from '@/src/store/authStore';

// Get state
const { user, token } = authStore.getState();

// Subscribe to changes
authStore.subscribe((state) => {
  console.log('Auth state updated:', state);
});

// Update state
authStore.getState().setAuthResponse(response);
authStore.getState().logout();
```

## API Client

Using **Axios** with interceptors:

```typescript
import apiClient from '@/src/services/api';

// Auto adds JWT to headers
// Auto refreshes expired tokens
// Auto redirects to login on 401

// Usage
const response = await apiClient.login(email, password);
const orders = await apiClient.getOrders(page, limit);
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### Cannot Connect to Backend
- Ensure backend is running on http://localhost:3001
- Check NEXT_PUBLIC_API_URL in `.env.local`
- Check CORS settings in backend

## Next Steps

1. ✅ Frontend running on http://localhost:3000
2. 📝 Build Auth pages (Login, Register)
3. 📊 Build Dashboard pages
4. 💼 Build Affiliate tools
5. 💰 Build Wallet & Withdrawal
6. 👨‍💼 Build Admin panel
7. 🚀 Deploy to Vercel

## Deployment to Vercel

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Deploy via Vercel
# 1. Connect your GitHub repo to Vercel
# 2. Configure environment variables
# 3. Deploy
```

Environment variables for production:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
NEXT_PUBLIC_FRONTEND_URL=https://yourdomain.com
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [DaisyUI Components](https://daisyui.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Axios Documentation](https://axios-http.com)
