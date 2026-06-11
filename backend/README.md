# Backend - GemStone Advisor

Steps:

1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Ensure PostgreSQL server is running and run `backend/db/schema.sql`.
3. Install dependencies and start server:

```bash
cd backend
npm install
npm run dev
```

Server will listen on `PORT` (default 5000).

Endpoints:
- `POST /api/recommend` { name, zodiac }
- `GET /api/recommend/history`
