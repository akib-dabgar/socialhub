# Security Rules

## Authentication

Use

* JWT Access Token
* Refresh Token

Requirements

* Token Expiration
* Token Rotation
* Logout Support

---

## Authorization

Implement

Role Based Access Control

Roles

* User
* Moderator
* Admin

---

## Input Validation

Validate

* Request Body
* Params
* Query

Use

Zod
Joi
Express Validator

---

## Password Security

Requirements

* Hash Passwords
* Salt Passwords

Use

bcrypt

---

## API Security

Requirements

* Rate Limiting
* Helmet
* CORS
* Request Validation

---

## Database Security

Never Store

* Plain Passwords
* Secrets
* Tokens

Use

Environment Variables

---

## AI Security

Prevent

* Prompt Injection
* Abuse
* Spam

Validate every prompt.

---

## Security Review Checklist

Before Merge

✓ Validation

✓ Authentication

✓ Authorization

✓ Error Handling

✓ Logging

✓ Secret Management
