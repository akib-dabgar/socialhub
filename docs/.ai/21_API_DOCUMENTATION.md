# API Documentation

## Authentication

POST /api/auth/register

POST /api/auth/login

POST /api/auth/logout

POST /api/auth/refresh-token

GET /api/auth/profile

---

## Users

GET /api/users

GET /api/users/:id

PUT /api/users/:id

DELETE /api/users/:id

---

## Posts

GET /api/posts

GET /api/posts/:id

POST /api/posts

PUT /api/posts/:id

DELETE /api/posts/:id

---

## Comments

POST /api/comments

PUT /api/comments/:id

DELETE /api/comments/:id

---

## Likes

POST /api/posts/:id/like

DELETE /api/posts/:id/like

---

## Follow

POST /api/users/:id/follow

DELETE /api/users/:id/follow

---

## Stories

GET /api/stories

POST /api/stories

DELETE /api/stories/:id

---

## Chat

GET /api/chats

POST /api/chats

GET /api/messages

POST /api/messages

---

## Notifications

GET /api/notifications

PUT /api/notifications/read

---

## AI Features

POST /api/ai/caption

POST /api/ai/hashtags

POST /api/ai/comments

POST /api/ai/search

POST /api/ai/moderation

---

## Response Format

Success

{
"success": true,
"data": {}
}

Error

{
"success": false,
"message": "Error Message"
}
