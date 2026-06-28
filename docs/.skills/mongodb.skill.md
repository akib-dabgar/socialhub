# MongoDB Skill

## Database Principles

* Design for scalability
* Keep schemas simple
* Avoid unnecessary nesting
* Use references when relationships grow

## Collections

Core Collections

* users
* posts
* comments
* likes
* follows
* stories
* chats
* messages
* notifications

## Schema Rules

Always include

* _id
* createdAt
* updatedAt

Use

timestamps: true

## Indexing

Always index

* email
* username
* post owner
* message chatId

Examples

User

email
username

Post

userId
createdAt

Message

chatId
createdAt

## Query Rules

Prefer

* pagination
* projection
* indexes

Avoid

* loading entire collections
* unnecessary populate calls

## Performance

Use

* lean()
* select()
* indexes

Monitor slow queries.

## Definition Of Done

✓ Indexed

✓ Validated

✓ Optimized

✓ Scalable
