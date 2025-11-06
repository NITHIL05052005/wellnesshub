# Health & Wellness (MERN + Tailwind + Chart.js)

Features:
- Auth (JWT): register/login
- Fitness tracking: log workouts (type, duration, distance, calories)
- Nutrition planning: log meals (calories, macros)
- Goal setting: create goals and view them
- Dashboard charts (weekly calories in vs out)

## 1) Setup

### Server
```
cd server
cp .env.example .env # fill MONGO_URI, JWT_SECRET, CLIENT_ORIGIN
npm install
npm run dev
```
### Client
```
cd client
npm install
npm run dev
```

Set `VITE_API_URL` in a `.env` file inside **client** if your API is on Render.

## 2) Deploy

### Backend (Render)
- Create new Web Service from your GitHub repo, root = `server/`
- Build command: `npm install`
- Start command: `npm start`
- Set Environment variables from `server/.env.example`

### Frontend (Netlify)
- New site from Git, select `client/` as base
- Build command: `npm run build`
- Publish directory: `client/dist`
- Add env var `VITE_API_URL` pointing to Render API URL

## 3) Git commands

```
git init
git add .
git commit -m "feat: health & wellness mern app"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Terms
- Do not share this confidential task.
- Open‑source allowed; avoid mentioning company name.
