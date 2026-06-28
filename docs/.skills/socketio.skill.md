# Socket.IO Skill

## Purpose

Real-time communication.

Features

* Chat
* Notifications
* Online Users
* Story Views

## Event Structure

Client
↓
Socket Event
↓
Handler
↓
Database
↓
Broadcast

## Naming Convention

chat:send

chat:receive

notification:new

user:online

user:offline

## Rules

Always

* Validate Payload
* Authenticate User
* Handle Disconnect

Never

* Trust Client Data
* Broadcast Sensitive Data

## Error Handling

Emit

error:event

when processing fails.

## Performance

Use rooms.

Avoid global broadcasts.

## Security

Verify JWT before connection.

Disconnect invalid users.

## Definition Of Done

✓ Authenticated

✓ Validated

✓ Logged

✓ Tested
