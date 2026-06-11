# Deployment Instructions

Frontend (Vercel):
- Create a new Vercel project, connect to this repository.
- Set build command: `npm run build` and output directory: `dist`.
- Add environment variable `VITE_API_BASE` pointing to backend URL (e.g., `https://your-backend.onrender.com`).

Backend (Render):
- Create a new Web Service on Render, connect repository.
- Build command: `npm install` and start command: `npm run start` or `npm run dev` for dev.
- Set environment variables: `DATABASE_URL`, `PORT`.
- Run `backend/db/schema.sql` against your Postgres database to create the recommendations table.

Database (PostgreSQL):
- Use Render Postgres, Supabase, ElephantSQL, or self-hosted.
- Apply `backend/db/schema.sql` to create the table.
