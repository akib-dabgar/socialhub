cat > /home/claude/ai-socialhub-clone/README.md << 'READMEEOF'
# 🤖 AI-Powered socialhub Clone (MERN + AI)

> Resume-worthy full-stack project for 3+ year MERN developers  
> Rebranded as SocialHub by Akib Dabgar (originally based on `jigar-sable/socialhub-mern`) with AI superpowers

---

## 🚀 What Makes This Different

| Standard Clone | This Project |
|---|---|
| Basic CRUD | AI Caption Generator |
| Manual hashtags | AI Hashtag Suggestions |
| Basic search | Smart Semantic Search |
| No moderation | AI Image Moderation |
| Basic comments | AI Comment Suggestions |

---

## 🛠 Tech Stack

### Frontend
- React + TypeScript
- Redux Toolkit
- Tailwind CSS
- Socket.IO Client

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.IO (real-time)
- Redis (caching, optional)

### AI Services
- **Anthropic Claude API** — Caption, Hashtag, Comment AI
- **Cloudinary** — Image upload + AI moderation
- **sentence-transformers** — Smart search embeddings

### DevOps
- Docker + Docker Compose
- GitHub Actions CI/CD

---

## 📁 Project Structure

```
ai-socialhub-clone/
├── docs/               ← All MD planning files (read these first)
│   ├── PHASES.md       ← Phase-by-phase task plan
│   ├── CONTEXT.md      ← GSD context file (update every session)
│   ├── AI_FEATURES.md  ← AI integration spec
│   ├── API_SPEC.md     ← All API endpoints
│   ├── SCHEMA.md       ← MongoDB schema design
│   └── CHECKLIST.md    ← Feature completion tracker
├── scripts/
│   └── setup.sh        ← One-command project setup
├── frontend/           ← React + TypeScript app
├── backend/            ← Node + Express API
└── docker-compose.yml
```

---

## ⚡ Quick Start

```bash
chmod +x scripts/setup.sh && ./scripts/setup.sh
```

---

## 🗺 Development Phases

| Phase | Focus | Est. Time |
|---|---|---|
| 0 | Repo Setup + Base Clone Migration | 1 day |
| 1 | Core Auth + Posts (TypeScript) | 3 days |
| 2 | Stories + Reels (basic) | 3 days |
| 3 | Real-time Chat + Notifications | 2 days |
| 4 | AI Features (Caption, Hashtag, Comments) | 3 days |
| 5 | Smart Search + Image Moderation | 2 days |
| 6 | Docker + CI/CD + Polish | 2 days |

See `docs/PHASES.md` for full task breakdown.

---

## 🔑 Environment Variables

Copy `backend/.env.example` → `backend/.env` and fill:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
ANTHROPIC_API_KEY=your_anthropic_key
REDIS_URL=redis://localhost:6379
CLIENT_URL=http://localhost:3000
```

---

## 📊 LinkedIn Description

> **AI-Powered socialhub Clone** | MERN + Anthropic Claude AI  
> Full-stack social media platform with real-time chat (Socket.IO), AI-generated captions & hashtags, smart semantic search, and AI image moderation. React/TypeScript · Node.js · MongoDB · Redis · Docker.
READMEEOF
echo "done"