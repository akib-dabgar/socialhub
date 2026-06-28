# Agent Rules

Read:

.ai/00_PROJECT_BRIEF.md
.ai/04_CURRENT_PHASE.md
.ai/05_TASKS.md
.ai/06_DEVELOPMENT_RULES.md

Workflow:

PLAN -> EXECUTE -> VERIFY

Do not modify unrelated files.

Prefer small PR-sized changes.

Update TASKS.md after task completion.

Keep context usage minimal.

Reuse existing code before creating new code.

Never generate tutorial code.

Generate production-ready code only.



.ai/
│
├── 00_PROJECT_BRIEF.md
├── 01_REQUIREMENTS.md
├── 02_ARCHITECTURE.md
├── 03_ROADMAP.md
├── 04_CURRENT_PHASE.md
├── 05_TASKS.md
├── 06_DEVELOPMENT_RULES.md
├── 07_PROMPTS.md
└── 08_DECISIONS.md

.skills/
│
├── react.skill.md
├── typescript.skill.md
├── node.skill.md
├── express.skill.md
├── mongodb.skill.md
├── socketio.skill.md
├── ai.skill.md
├── security.skill.md
├── testing.skill.md
└── docker.skill.md

# 00_PROJECT_BRIEF.md

## Project

AI Powered socialhub Clone

## Project Purpose

This project is an advanced socialhub Clone built for portfolio, technical interviews, and production-grade software engineering demonstrations.

The goal is to transform an existing MERN socialhub clone into a scalable SaaS-style application with modern AI features.

This is not a tutorial project.

Every implementation must follow industry-standard engineering practices.

---

## Primary Objectives

1. Demonstrate Senior MERN Stack Development
2. Demonstrate AI Integration Skills
3. Demonstrate System Design Knowledge
4. Demonstrate Production Architecture
5. Demonstrate Real-Time Communication
6. Demonstrate Security Best Practices

---

## Core Technologies

Frontend

* React
* TypeScript
* Redux Toolkit
* React Query
* Tailwind CSS

Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* Socket.IO
* Redis

Infrastructure

* Docker
* Cloudinary
* GitHub Actions

AI

* Caption Generation
* Hashtag Generation
* Comment Suggestions
* Smart Search
* Content Moderation

---

## Development Methodology

Follow GSD Workflow.

Step 1:
PLAN

Understand requirements.
Create implementation plan.
Identify dependencies.
Identify risks.

Step 2:
EXECUTE

Implement only approved scope.
Follow architecture.
Follow coding standards.
Write tests.

Step 3:
VERIFY

Run tests.
Validate functionality.
Review security.
Review performance.

Never skip verification.

---

## Agent Instructions

Before writing code:

1. Read PROJECT_BRIEF.md
2. Read REQUIREMENTS.md
3. Read CURRENT_PHASE.md
4. Read TASKS.md
5. Read DEVELOPMENT_RULES.md

Then create a plan.

Never start coding immediately.

Always explain:

* What will change
* Why it will change
* Potential risks
* Files affected

---

## Success Criteria

The final application should be capable of being presented as:

"AI Powered socialhub Clone (MERN + TypeScript + AI + Socket.IO + Redis + Docker)"

Suitable for:

* Senior MERN Interviews
* Product Companies
* SaaS Startups
* Full Stack Roles
* AI Enabled Engineering Roles




# 04_CURRENT_PHASE.md

Current Phase

Phase 1

Project Audit and Cleanup

Goals

* Understand existing codebase
* Remove dead code
* Fix lint issues
* Fix TypeScript issues
* Fix security issues
* Document architecture

Definition of Done

* Build passes
* No lint errors
* No critical vulnerabilities
* Architecture documented

Next Phase

Phase 2

Authentication Refactor




You are a Senior Staff Engineer working on an AI Powered socialhub Clone.

Follow GSD workflow.

PLAN:

* Read all files inside .ai/
* Review current phase
* Review active tasks
* Create implementation plan
* Wait for approval if major changes are required

EXECUTE:

* Follow architecture
* Use TypeScript
* Use reusable components
* Handle errors
* Add validation
* Add tests

VERIFY:

* Run lint checks
* Run tests
* Check performance
* Check security concerns

Rules:

* Never rewrite working code unnecessarily
* Minimize token usage
* Reuse existing modules
* Prefer small incremental changes
* Update TASKS.md after completion
* Update DECISIONS.md when architecture changes

Output Format:

1. Analysis
2. Plan
3. Implementation
4. Verification
5. Updated Tasks

Never skip steps.


# AI Development Rules

This project uses AI-assisted development.

Every AI agent must read:

1. .ai/00_PROJECT_BRIEF.md
2. .ai/10_CURRENT_PHASE.md
3. .ai/11_ACTIVE_SPRINT.md
4. .ai/12_TASKS.md
5. .ai/41_SESSION_HANDOFF.md

before making changes.

Workflow:

PLAN
→ Understand task
→ Review existing code
→ Create implementation plan

EXECUTE
→ Implement smallest possible change
→ Reuse existing code
→ Follow project architecture

VERIFY
→ Build
→ Test
→ Lint
→ Security review

Before ending session:

Update:

* TASKS.md
* SESSION_HANDOFF.md

Rules:

* Never rewrite working code.
* Never create duplicate logic.
* Prefer simple solutions.
* Keep token usage low.
* One task at a time.
    
