# Technical Debt

## Purpose

Track shortcuts, legacy code, and improvements.

---

## TD-001
Area: Authentication
Description: Audited legacy JWT token flow.
Status: Resolved
Proposed Fix: Completed refactor to rotating Access/Refresh HTTP-only cookie-based tokens.

---

## TD-002
Area: Socket.IO
Description: Secure connection upgrade.
Status: Resolved
Proposed Fix: Implemented cookie validation middleware during the initial handshake.

---

## TD-003
Area: Database
Description: Index optimization.
Status: Resolved
Proposed Fix: Verified indices on username, email, and session tokens.

---

## TD-004
Area: Codebase Migration
Description: Entire application is written in JavaScript (`.js`/`.jsx`) instead of TypeScript (`.ts`/`.tsx`).
Impact: Lack of static type checking leads to potential runtime errors and makes scaling/refactoring more risk-prone.
Priority: High
Future Fix: Prepare a TypeScript migration plan and migrate files component by component.

---

Rules

Every technical debt item must include:

* Description
* Impact
* Priority
* Proposed Fix
