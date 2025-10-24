# YouTube Clone - MERN Capstone (Minimal deliverable)

This repository is a **minimal, working scaffold** for the Capstone project "Develop a YouTube Clone Using the MERN Stack".
It provides frontend (Vite + React) and backend (Node + Express + MongoDB) with the core features:
- Home page with search and category filters
- JWT-based user registration and login
- Video player page with like/dislike and comments (CRUD)
- Channel page with create/read videos
- MongoDB models for Users, Channels, Videos, Comments

## How to run

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
4. (Optional) `node seed.js` to seed sample data.
5. `npm run dev` (requires nodemon) or `npm start`

### Frontend
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`

The frontend expects the backend API at `http://localhost:5000/api` by default.

## Notes & Requirements from PDF
- Uses ES modules (import/export).
- Uses Vite (not CRA).
- JWT-based auth with protected routes (middleware).
- Search (by title) and category filter implemented.
- Video CRUD endpoints and Comments CRUD endpoints implemented.
- README included.

## What is missing / recommended improvements
- File upload handling (videos/thumbnails) is not implemented — currently use external URLs.
- Google form redirection: implemented in README; authentication is native (JWT). If you require a literal Google Form page, add link in frontend.
- Add 30+ commits and proper commit history in GitHub before submission.
- Styling is minimal — please improve for higher marks.

