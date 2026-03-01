# Grocery Final (MERN)

Professional merged MERN Grocery Supermarket project.

## Project Structure

```
Grosary-Final/
  backend/
  frontend/
```

## Backend Highlights
- Express + Mongoose
- REST APIs: auth, categories, products, reviews
- JWT auth (cookie + bearer)
- Modular controllers/routes/middleware
- File uploads for categories/products images
- Centralized error handling
- Runs on `PORT=3000`

## Frontend Highlights
- React + Vite
- Deep-style UI/pages retained and cleaned
- Axios service layer
- Auth context for session/profile handling
- Dynamic data integration (categories/products/deals/reviews)

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
# update MONGODB_URI and JWT_SECRET
npm run dev
```

### 2) Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
# VITE_API_URL should be http://localhost:3000/api
npm run dev
```

## Important Env Values

Backend `.env`:
- `PORT=3000`
- `MONGODB_URI=...`
- `JWT_SECRET=...`
- `CLIENT_URLS=http://localhost:5173`

Frontend `.env`:
- `VITE_API_URL=http://localhost:3000/api`

## Main API Routes
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`
- `GET /api/categories`
- `GET /api/products`
- `GET /api/products/popular`
- `GET /api/products/deals`
- `GET /api/products/:id`
- `GET /api/products/:id/reviews`
- `POST /api/products/:id/reviews` (auth required)

## Notes
- Existing image assets are served from backend `public/images`.
- Frontend static design assets are available under `frontend/public/assets`.
