# Daily Productivity Tracker

A production-style frontend project built to practice a senior-level mindset through product design, architecture, UX, and technical decision-making.

## Overview

This project is a daily productivity tracking app where users log their intent, goals, and outcomes for the day. The goal is not just to build a working interface, but to create a product that helps users reflect on patterns, measure consistency, and gain useful insights over time.

This project is also meant to showcase:
- strong frontend architecture
- thoughtful UX
- clear domain modeling
- realistic product behavior
- the ability to explain technical trade-offs

## What I Want to Achieve

I want to build a production-like frontend application that feels like a real product rather than a simple CRUD demo.

The main goals are:
- create a clean, scalable frontend architecture
- model the domain clearly with strong TypeScript types
- build complete user flows for daily check-ins and reviews
- include loading, error, empty, and success states
- provide productivity insights and analytics
- demonstrate professional standards in accessibility, testing, and deployment

## Planned Tech Stack

### Core
- Next.js
- React
- TypeScript

### Planned additions
- React Query for server state management
- Supabase for backend and authentication
- Charting library for analytics visualizations
- Vercel for deployment

## Planned Project Structure

The project will follow a feature-based structure to keep UI, business logic, hooks, and data access organized by domain.

Example structure:

```text
src/
  app/
  features/
    entries/
    analytics/
    auth/
  shared/
tests/

```

## Current Status

Project initialized with Next.js and TypeScript.

## Why This Project

This project is designed to demonstrate not only implementation skills, but also product thinking:
- defining what makes a productive day
- handling partial and imperfect user behavior
- turning data into insights
- making conscious trade-offs between speed, clarity, and scalability


## Getting Started

### Install dependencies:

npm install

### Run the development server:

npm run dev

## Roadmap / Planned Issues

- [x] Issue 1: Setup project
- [x] Issue 2: Project structure
- [ ] Issue 3: Domain models
- [ ] Issue 4: Setup backend
- [ ] Issue 5: Authentication
- [ ] Issue 6: Data layer
- [ ] Issue 7: React Query
- [ ] Issue 8: Morning form
- [ ] Issue 9: Evening form
- [ ] Issue 10: Daily flow
- [ ] Issue 11: Dashboard
- [ ] Issue 12: UX states
- [ ] Issue 13: Error handling
- [ ] Issue 14: Cleanup
- [ ] Issue 15: History view
- [ ] Issue 16: Entry card
- [ ] Issue 17: Status badges
- [ ] Issue 18: Filtering
- [ ] Issue 19: Edit entries
- [ ] Issue 20: Business logic
- [ ] Issue 21: Empty states
- [ ] Issue 22: TypeScript cleanup
- [ ] Issue 23: UI polish
- [ ] Issue 24: Accessibility
- [ ] Issue 25: Review
- [ ] Issue 26: Analytics page
- [ ] Issue 27: Metrics
- [ ] Issue 28: Analytics logic
- [ ] Issue 29: Chart
- [ ] Issue 30: Heatmap
- [ ] Issue 31: Insights
- [ ] Issue 32: Optimistic UI
- [ ] Issue 33: Performance
- [ ] Issue 34: Lazy load
- [ ] Issue 35: Mobile
- [ ] Issue 36: Review
- [ ] Issue 37: Deploy
- [ ] Issue 38: Bug fixes
- [ ] Issue 39: Error boundary
- [ ] Issue 40: Edge cases
- [ ] Issue 41: Final UI
- [ ] Issue 42: Accessibility improvements
- [ ] Issue 43: README
- [ ] Issue 44: README advanced
- [ ] Issue 45: Screenshots
- [ ] Issue 46: Git cleanup
- [ ] Issue 47: Tests
- [ ] Issue 48: Final review
- [ ] Issue 49: Narrative
- [ ] Issue 50: Publish

## Current Status

Project initialized with Next.js and TypeScript.

Completed so far:
- initial project setup
- base feature-based folder structure

Initial setup decisions:
- using `src/` directory
- keeping default import alias `@/*`
- including `AGENTS.md`
- deferring React Compiler for now

Current structure includes:
- `src/app`
- `src/features/entries`
- `src/features/analytics`
- `src/features/auth`
- `src/shared`
- `tests/e2e`
- `tests/integration`

## Development Notes

This README will be updated as the project evolves to document:
- completed issues
- architecture decisions
- trade-offs
- setup changes
- feature milestones

Latest progress:
- Issue 1 completed: project initialized
- Issue 2 completed: feature-based folder structure added
- Next up: Issue 3 — Domain models
