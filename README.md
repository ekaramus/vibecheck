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

## Development Notes

This README will be updated as the project evolves to document:
- completed issues
- architecture decisions
- trade-offs
- setup changes
- feature milestones

## Getting Started

### Install dependencies:

npm install

### Run the development server:

npm run dev

## Change log

1. Project initialized with Next.js and TypeScript.

Initial setup decisions:
- using `src/` directory
- keeping default import alias `@/*`
- including `AGENTS.md`
- deferring React Compiler for now

