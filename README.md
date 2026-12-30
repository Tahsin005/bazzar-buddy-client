# Bazzar Buddy

Bazzar Buddy is your premier online marketplace where users can both buy and sell a wide variety of products. Whether you're looking to purchase unique items or list your own for sale, our platform offers a seamless and secure experience for all users.


## Features
1. Product Listings: Browse through thousands of products listed by users just like you using multiple layers of filtering.
2. User Accounts: Create an account to manage your listings, track you purchases, transactions.
3. List Your Products: Easily create, edit, delete listings for items you want to sell, complete with photo, descriptions, category and pricing.
4. Secure Transactions: Our platform ensures secure payment processing for both buyers and sellers.

5. Reviews: Leave feedback on your purchased product.
## Technology used

**Front-end:** React, TailwindCSS

**Backend:** Django REST API, PostgreSQL


## Installation

### Prerequisites

- Node.js 18+ and npm
- The `bazzar-buddy-server` API running on `http://127.0.0.1:8000`

### Steps

```bash
git clone https://github.com/Tahsin005/BazzarBuddy
cd BazzarBuddy/bazzar-buddy-client
npm install
cp .env.example .env   # VITE_API_BASE_URL=/api/v1 (Vite proxies /api to the Django server)
npm run dev
```

The dev server runs at `http://localhost:5173` and proxies `/api/*` to `http://127.0.0.1:8000`.

For production, build with `npm run build` and set `VITE_API_BASE_URL` to the full API base URL including `/api/v1` (for example `https://api.example.com/api/v1`).

### Checks

```bash
npm run lint
npm test          # unit tests for shared utilities
npm run build
```

CI runs these on every push and pull request (`.github/workflows/ci.yml`).
