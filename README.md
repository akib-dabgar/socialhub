# 📸 SocialHub — MERN Stack

A full-stack social media application built with the MERN stack (MongoDB, Express, React, Node.js). This is a portfolio-quality project demonstrating strong full-stack development skills with real-time features, AI-powered tools, and a clean, modern UI.

## ✨ Features

### Core Social Features
- 🔐 **Authentication** — Register, Login, Logout with JWT access tokens + refresh token rotation
- 👤 **User Profiles** — Bio, avatar, website, post grid, followers/following
- 📸 **Posts** — Create, edit caption, delete with image upload
- ❤️ **Likes** — Like/unlike posts with animated heart effect
- 💬 **Comments** — Add and delete comments
- 🔖 **Saved Posts** — Save/unsave posts to your collection
- 👥 **Follow/Unfollow** — Follow other users, see followers/following lists
- 🔍 **Explore** — Search users and browse all posts in a grid
- 💌 **Direct Messages** — Real-time chat with Socket.io, typing indicators, online presence
- 🔑 **Forgot/Reset Password** — Email-based password reset via SendGrid

### AI Features (Claude API)
- ✨ **AI Caption Generator** — Generate captions from an image description with tone selection
- 🏷️ **AI Hashtag Generator** — Auto-generate relevant hashtags for your caption
- 💡 **AI Comment Suggestions** — Get smart comment ideas for any post

> All AI features have mock fallbacks — they work without an API key.

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm

### 1. Clone the repository
```bash
git clone https://github.com/akib-dabgar/socialhub.git
cd socialhub-mern
```

### 2. Install backend dependencies
```bash
npm install
```

### 3. Install frontend dependencies
```bash
cd frontend && npm install && cd ..
```

### 4. Set up environment variables

Create `backend/config/config.env` (copy from the example):
```bash
copy backend/config/config.env.example backend/config/config.env
```

Then fill in your values:
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/SocialHub

JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_REFRESH_EXPIRE=7d
COOKIE_EXPIRE=7

NODE_ENV=development

# Optional — for password reset emails
SENDGRID_API_KEY=
SENDGRID_MAIL=
SENDGRID_RESET_TEMPLATEID=

# Optional — for Claude AI features
ANTHROPIC_API_KEY=
```

### 5. Run the app

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
npm run dev
# Server runs on http://localhost:4000
```

**Terminal 2 — Frontend:**
```bash
cd frontend && npm start
# App opens at http://localhost:3000
```

---

## 📁 Project Structure

```
socialhub/
├── backend/
│   ├── config/          # Database connection & env config
│   ├── controllers/     # Route handler logic
│   ├── middlewares/     # Auth, error, socket auth
│   ├── models/          # Mongoose schemas (TypeScript)
│   ├── routes/          # Express routes
│   └── utils/           # Helpers (email, cookies, file upload, AI)
├── frontend/
│   └── src/
│       ├── actions/     # Redux async actions (Thunk)
│       ├── components/  # React components
│       ├── constants/   # Redux action type constants
│       ├── reducers/    # Redux reducers
│       └── utils/       # Axios config, constants
├── public/
│   └── uploads/         # Local file uploads (created automatically)
└── server.js            # Express + Socket.io server entry point
```

---

## 🔑 Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Secret key for access tokens |
| `JWT_EXPIRE` | ✅ | Access token expiry (e.g. `15m`) |
| `JWT_REFRESH_SECRET` | ✅ | Secret key for refresh tokens |
| `JWT_REFRESH_EXPIRE` | ✅ | Refresh token expiry (e.g. `7d`) |
| `COOKIE_EXPIRE` | ✅ | Refresh cookie expiry in days |
| `PORT` | ❌ | Server port (default: `4000`) |
| `NODE_ENV` | ❌ | `development` or `production` |
| `SENDGRID_API_KEY` | ❌ | For forgot-password emails |
| `SENDGRID_MAIL` | ❌ | Sender email address |
| `SENDGRID_RESET_TEMPLATEID` | ❌ | SendGrid email template ID |
| `ANTHROPIC_API_KEY` | ❌ | For Claude AI features (mock fallback if not set) |

---

## 🚢 Production Deployment

### Build the frontend
```bash
npm run heroku-postbuild
# or manually:
cd frontend && npm run build
```

### Set environment variables
Set all required environment variables on your hosting platform.

### Set `NODE_ENV=production`
In production, the Express server serves the React build from `frontend/build/`.

### Platforms that work well
- **Railway** — One-click deploy with MongoDB add-on
- **Render** — Free tier available
- **Heroku** — Set up `Procfile` (already included)
- **VPS** — Use PM2 + Nginx

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 17, Redux, TailwindCSS, Material UI |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (access + refresh tokens), httpOnly cookies |
| Real-time | Socket.io |
| File Upload | Multer (local disk) |
| AI | Claude API (Anthropic) with mock fallbacks |
| Email | SendGrid |

---

## 📝 License

ISC License — See [LICENSE.md](LICENSE.md)
