# GemStone AI Advisor

GemStone AI Advisor is a complete PERN web application offering personalized gemstone recommendations based on zodiac signs, astrology, and AI-enhanced insights.

The app includes a backend API, authentication, AI-powered explanation generation, and a responsive React frontend with Tailwind CSS and Framer Motion.

## Project structure
- `backend/`: Express API, JWT auth, recommendation service, OpenAI integration
- `frontend/`: Vite React app, authentication pages, recommendation form, dashboard, animated UI

## Quick start

### Backend
1. Create a PostgreSQL database and set `DATABASE_URL` in `backend/.env`.
2. Run SQL in `backend/db/schema.sql` to create tables.
3. Install and start server:

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API endpoints
- `POST /api/auth/signup` - create user account
- `POST /api/auth/login` - login and receive JWT
- `GET /api/auth/profile` - get user profile
- `POST /api/recommend` - create recommendation
- `GET /api/recommend/history` - fetch recommendation history
