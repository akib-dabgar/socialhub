# Docker Skill

## Goal

Provide consistent environments.

## Services

Frontend

React Application

Backend

Node.js API

Database

MongoDB

Cache

Redis

## Rules

Every service should have:

* Dockerfile
* Environment Variables
* Health Check

## Docker Compose

Services

* frontend
* backend
* mongodb
* redis

## Environment Variables

Never hardcode:

* Secrets
* API Keys
* Database URLs

Use .env files.

## Build Rules

Optimize image size.

Use multi-stage builds when possible.

## Production

Requirements

* Health Checks
* Restart Policies
* Resource Limits

## Definition Of Done

✓ Build Successful

✓ Containers Start

✓ Environment Variables Loaded

✓ Health Checks Pass
