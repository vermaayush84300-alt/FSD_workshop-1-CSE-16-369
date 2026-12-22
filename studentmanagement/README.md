# Student Management System (React + Express + MongoDB Atlas)

## Run it
**Backend** (http://localhost:5000)
```
cd backend
npm install
npm run dev      # or: npm start
```
**Frontend** (http://localhost:5173)
```
cd frontend
npm install
npm run dev
```

## Setup notes
- `backend/.env` holds `PORT`, `MONGO_URI`, `CLIENT_URL` (see `.env.example`). It is git-ignored.
- In MongoDB Atlas, add your IP under **Network Access** or the connection will time out.
- Optional: `frontend/.env` with `VITE_API_URL` if the API is not on port 5000.

## API
| Method | URL | Purpose |
|---|---|---|
| GET | /api/students | list all |
| GET | /api/students/:id | one student |
| POST | /api/students | add |
| PUT | /api/students/:id | update |
| DELETE | /api/students/:id | delete |
