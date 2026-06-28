cat > /home/claude/ai-socialhub-clone/docs/AI_FEATURES.md << 'EOF'
# 🤖 AI_FEATURES.md — AI Integration Spec
> All AI features use Anthropic Claude API from the backend only.

---

## Architecture

```
Frontend (React)
    ↓ POST /api/ai/caption
Backend (Express)
    ↓ Anthropic SDK
Claude API (claude-sonnet-4-20250514)
    ↓ Redis cache
Frontend
```

---

## Feature 1: AI Caption Generator

### Endpoint
```
POST /api/ai/caption
Body: { "imageDescription": "sunset at beach", "tone": "casual" }
Response: { "caption": "...", "alternatives": ["...", "..."] }
```

### Claude Prompt Template
```
You are an socialhub caption expert. Generate 3 engaging captions for: "{imageDescription}".
Tone: {tone}. Max 150 chars each, include 1-2 emojis.
Return JSON: { "captions": ["...", "...", "..."] }
```

### Frontend UX
1. User uploads image → "✨ Generate Caption" button
2. Loading spinner → 3 caption cards shown
3. User picks one → fills caption input

---

## Feature 2: AI Hashtag Generator

### Endpoint
```
POST /api/ai/hashtags
Body: { "caption": "Golden hour at beach", "category": "travel" }
Response: { "hashtags": ["#sunsetvibes", "#beachlife", ...] }
```

### Claude Prompt Template
```
Generate 15 socialhub hashtags for: "{caption}". Category: {category}.
Mix: 3 trending (1M+ posts), 7 medium, 5 niche.
Return JSON: { "hashtags": ["#tag1", ...] }
```

---

## Feature 3: AI Comment Suggestions

### Endpoint
```
POST /api/ai/comment-suggestions
Body: { "postCaption": "Ran my first marathon!", "postAuthorName": "john" }
Response: { "suggestions": ["Amazing achievement! 🔥", ...] }
```

### Frontend UX
- "💬 Suggest" button above comment input
- 3 suggestion chips → tap to fill input

---

## Feature 4: AI Content Moderation

### Endpoint
```
POST /api/ai/moderate  (called internally on post create)
Body: { "caption": "...", "imageUrl": "..." }
Response: { "safe": true, "reason": "" }
```

Flow: Post submitted → Claude checks caption + Cloudinary checks image → Both safe = published

---

## Feature 5: Smart Search

```
GET /api/search?q=sunset+beach&type=posts
Response: { "users": [], "posts": [], "hashtags": [], "suggested": [] }
```

---

## Rate Limiting

```javascript
rateLimit({ windowMs: 60000, max: 10 }) // 10 AI calls/min per user
```

---

## Redis Cache Pattern

```javascript
const key = `ai:caption:${md5(description + tone)}`;
const cached = await redis.get(key);
if (cached) return JSON.parse(cached);
const result = await callClaude(prompt);
await redis.setex(key, 3600, JSON.stringify(result));
```

---

## Error Fallback

```json
{ "error": "AI unavailable", "code": "AI_ERROR", "fallback": true }
```
Frontend hides AI button gracefully when fallback=true.
EOF
echo "done"