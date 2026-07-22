# Portfolio — Setup Guide

MERN stack portfolio. Frontend: React + Vite + Tailwind + Framer Motion.
Backend: Express + MongoDB (Projects & Contact messages).

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

`.env` file kholo aur `MONGO_URI` set karo:
- Agar MongoDB local install hai: `mongodb://127.0.0.1:27017/portfolio` (already default hai)
- Agar MongoDB Atlas (free cloud DB) use karna hai: [mongodb.com/atlas](https://www.mongodb.com/atlas) pe free cluster banao aur connection string yahan paste karo

Fir sample projects seed karo (taaki Projects section khaali na dikhe):

```bash
npm run seed
```

Server start karo:

```bash
npm run dev
```

Ye `http://localhost:5000` pe chalega. Browser mein `http://localhost:5000` khol ke check kar sakte ho — `{"status":"ok"}` dikhna chahiye.

## 2. Frontend setup

Naye terminal mein:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Ye `http://localhost:5173` pe chalega. Browser mein khol ke dekh lo.

## 3. Apni details fill karo

Har file mein `TODO:` comments diye hain jaha tumhari details daalni hain:

- `frontend/index.html` — page title
- `frontend/src/components/Navbar.jsx` — naam/logo
- `frontend/src/components/Hero.jsx` — headline, tagline, intro
- `frontend/src/components/About.jsx` — about paragraph
- `frontend/src/components/Skills.jsx` — skills list
- `frontend/src/components/Contact.jsx` — email, GitHub, LinkedIn links
- `frontend/src/components/Footer.jsx` — naam

Resume PDF `frontend/public/resume.pdf` mein daal do — Hero section ka "Download resume" button usko link karega.

## 4. Naye projects add karna (future mein)

Backend chal raha ho toh 2 tarike hain:

**Option A — seed.js edit karo** (`backend/seed.js`), naya project object add karo array mein, fir dobara `npm run seed` chalao.

**Option B — API se POST karo** (Postman ya curl se), bina kisi frontend code change ke — site automatically naya project dikha dega:

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "description": "What it does",
    "techStack": ["React", "Node.js"],
    "githubUrl": "https://github.com/you/repo",
    "liveUrl": "",
    "featured": true
  }'
```

## 5. Deployment (jab ready ho)

- **Frontend**: Vercel ya Netlify pe free deploy ho jayega (`frontend` folder ko root banao). `VITE_API_URL` env variable wahan deployed backend URL pe set karna mat bhoolna.
- **Backend**: Render.com ke free tier pe deploy kar sakte ho. `MONGO_URI` aur `CLIENT_ORIGIN` env variables wahan set karo (CLIENT_ORIGIN = tumhari deployed frontend URL).
- **Database**: MongoDB Atlas free tier (512MB) is enough for a portfolio.

## Notes

- Design tokens (colors/fonts) `frontend/tailwind.config.js` mein hain agar palette change karni ho.
- Contact form submissions MongoDB mein save hoti hain (`Message` collection) — GET `/api/contact` se dekh sakte ho sab messages (isko baad mein password-protect karna, agar publicly deploy karo).
