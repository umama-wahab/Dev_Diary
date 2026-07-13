# DevDiary — Full-Stack Blogging Platform

A modern, premium blogging platform built for developers. Inspired by Medium, Hashnode, and Notion.

**Tech Stack:** React + Vite + Tailwind CSS (frontend) · Node.js + Express + MongoDB (backend)

---

## Project Structure

```
devdiary/
├── frontend/          # React + Vite app → deploy to Vercel
└── backend/           # Express API   → deploy to Render
```

---

## Quick Start (Local Development)

### 1. MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free cluster
2. Create a database user (username + password)
3. Whitelist IP `0.0.0.0/0` (allow all) in Network Access
4. Click **Connect → Drivers** and copy your connection string

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASS@cluster0.mongodb.net/devdiary?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

```bash
npm install
npm run dev        # starts on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

```bash
npm install
npm run dev        # starts on http://localhost:5173
```

---

## Deployment

### Backend → Render

1. Push your `backend/` folder to a GitHub repo
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables:
   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | your Atlas connection string |
   | `JWT_SECRET` | a long random secret |
   | `CLIENT_URL` | your Vercel frontend URL (add after deploy) |
6. Deploy. Copy the Render URL (e.g. `https://devdiary-api.onrender.com`)

### Frontend → Vercel

1. Push your `frontend/` folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import the repo
4. Add Environment Variable:
   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://your-render-url.onrender.com/api` |
5. Deploy
6. Go back to Render and add the Vercel URL as `CLIENT_URL`

---

## API Reference

### Auth
| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | `/api/auth/register` | `{fullName, username, email, password}` | — |
| POST | `/api/auth/login` | `{email, password}` | — |

### Blogs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/blogs` | List all (supports `?search=&category=&page=&limit=`) | — |
| GET | `/api/blogs/:id` | Single blog | — |
| GET | `/api/blogs/my/posts` | Current user's blogs | ✅ |
| POST | `/api/blogs` | Create blog | ✅ |
| PUT | `/api/blogs/:id` | Update blog (owner only) | ✅ |
| DELETE | `/api/blogs/:id` | Delete blog (owner only) | ✅ |
| POST | `/api/blogs/:id/like` | Toggle like | ✅ |

### Users
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/users/profile` | ✅ |

---

## Features

- ✅ JWT authentication with bcrypt password hashing
- ✅ Protected routes (frontend + backend)
- ✅ Full CRUD for blog posts
- ✅ Like/unlike posts
- ✅ Search by title, category, tags
- ✅ Filter by category (Technology, Programming, Design, Business, Education, Lifestyle)
- ✅ Pagination
- ✅ Reading time calculation
- ✅ Loading skeletons
- ✅ Toast notifications
- ✅ Empty & error states
- ✅ Mobile-first responsive design
- ✅ Markdown-style content rendering
- ✅ Tag system (up to 5 tags per post)
- ✅ Cover image support
- ✅ User dashboard with stats
- ✅ Post management page
