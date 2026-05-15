# Daily Productivity Tracker

A production-style frontend project built to practice a senior-level mindset through product design, architecture, UX, and technical decision-making.

## Overview

This project is a daily productivity tracking app where users log their goals and outcomes for the day. The goal is not just to build a working interface, but to create a product that helps users reflect on patterns, measure consistency, and gain useful insights over time.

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

## Why This Project

This project is designed to practice product-minded frontend development, not just implementation.

It focuses on:
- defining what makes a productive day
- keeping the daily model intentionally simple
- handling imperfect and incomplete user input
- turning reflection data into useful insights
- making conscious trade-offs between clarity, simplicity, and scalability


## Getting Started

### Install dependencies:

npm install

### Run the development server:

npm run dev

## Roadmap / Planned Issues

- [x] Issue 1: Setup project
- [x] Issue 2: Project structure
- [x] Issue 3: Domain models
- [x] Issue 4: Setup backend
- [x] Issue 5: Authentication
- [x] Issue 6: Data layer
- [x] Issue 7: React Query
- [x] Issue 8: Morning form
- [x] Issue 9: Evening form
- [x] Issue 10: Daily flow
- [x] Issue 11: Dashboard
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
- [x] Issue 37.5: Repository protection and licensing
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
- initial domain models for daily entries
- derived status helper for entries
- Vitest setup for unit testing
- Supabase project setup
- local Supabase connection verified
- initial `daily_entries` database schema
- Row Level Security policies for user-owned entries
- Supabase SSR setup for browser, server, and middleware
- email and password authentication flow
- server-side data layer for `daily_entries`
- unit tests for data mappers and server-side entry API functions
- selective React Query setup for interactive entry flows
- passing hook tests for the first React Query entry hooks
- morning check-in form for today’s entry
- evening reflection form for today’s entry
- focused component tests for morning and evening forms
- guided daily flow on the dashboard
- daily flow state helper and tests
- completed-day summary state
- component tests for daily flow and completed summary
- product-style dashboard layout
- reusable dashboard support components
- `useTodayEntry` hook and tests
- today entry widget and tests
- basic UI styling for dashboard, forms, completed state, widget, and authentication pages

Initial setup decisions:
- using `src/` directory
- keeping default import alias `@/*`
- including `AGENTS.md`
- deferring React Compiler for now

Backend decisions so far:
- using Supabase for persistence and authentication
- enabling Data API for app integration
- enabling automatic RLS for safer defaults
- keeping secrets out of the repository through `.env.local`
- storing only source fields for derived entry status
- keeping `goal` text optional by design

Authentication status:
- email and password sign-up is available
- email and password login is available
- email confirmation flow is enabled
- sign-out is implemented
- protected server-side access is working through the Supabase SSR setup

Possible future authentication extensions:
- GitHub login
- Google login
- one-time link / magic link login

Data layer status:
- server-only entry access is centralized in separate API files
- read and write operations use the authenticated Supabase server client
- database naming is mapped inside the API layer
- `user_id` is always derived from the authenticated session
- data layer functions are covered by unit tests and manually verified against Supabase

React Query status:
- React Query provider is set up at the app level
- entry query keys are defined
- route handlers are available for entry reads and writes
- the first React Query hooks are in place for interactive entry flows
- hook-level tests are passing

Morning form status:
- today’s entry is preloaded into the form
- morning energy is required
- goal is optional
- saving uses upsert to support both create and update
- the first real daily check-in flow is now available

Evening form status:
- today’s entry is preloaded into the form
- `goalCompleted` is required
- evening engagement is required
- evening productivity is required
- saving uses upsert to support both create and update
- the second half of the daily check-in flow is now available

Dashboard status:
- the dashboard now has a dedicated header, primary today section, and supporting side cards
- `DailyFlow` remains the primary action area for the signed-in user
- a compact today-status card summarizes the current flow state
- a reusable `useTodayEntry` hook is available for client-side dashboard widgets
- a today-entry widget provides a lightweight snapshot of the current stored entry
- dashboard support components and widgets are covered by focused tests

UI status:
- basic Tailwind-based styling has been added
- dashboard and auth pages now use a cleaner card-based layout
- the morning form, evening form, completed summary, and dashboard widgets use a shared visual language
- the dashboard now feels more like a product home screen instead of a simple container for forms
- this is still an initial styling pass, with further polish planned later

## Development Notes

### Update 1

This README will be updated as the project evolves to document:
- completed issues
- architecture decisions
- trade-offs
- setup changes
- feature milestones

### Update 2

Latest progress:
- Issue 1 completed: project initialized
- Issue 2 completed: feature-based folder structure added
- Next up: Issue 3 — Domain models

### Update 3 — Domain models

Defined the initial domain model for daily entries and kept the data structure intentionally simple around one small daily goal.

Added:
- `DailyEntry`
- `CreateDailyEntryInput`
- `UpdateDailyEntryInput`
- `EntryFilters`
- `EntryStatus`
- `ReflectionLevel`

Key decisions:
- removed percentage-based completion in favor of a simple boolean `goalCompleted`
- decided not to store `status` directly; status will be derived from the date and the presence of required morning/evening fields
- added a dedicated `in_progress` status for entries that have been started but not fully completed yet
- kept the daily goal simple: done or not done
- introduced a shared 3-point reflection scale for check-ins and reflections

Planned derived statuses:
- `empty`
- `planned`
- `in_progress`
- `missed`
- `completed`

Reflection fields:
- `morningEnergy`
- `eveningEngagement`
- `eveningProductivity`

### Update 4 — Status derivation and test setup

Added the first unit testing setup and implemented derived status logic for daily entries.

Completed in this step:
- added Vitest for unit testing
- added `getEntryStatus` helper to derive entry status from entry data
- added unit tests covering status derivation scenarios and edge cases

Key decisions:
- entry status is derived from the date and available check-in/reflection fields instead of being stored directly
- testing starts with business logic first, before UI-level tests
- Vitest is used as the unit test runner for fast TypeScript-friendly testing

Derived statuses:
- `empty`
- `planned`
- `in_progress`
- `missed`
- `completed`

Current testing scope:
- missing entry data
- future, current, and past dates
- partial and complete reflection data
- edge cases in status transitions

### Update 5 — Supabase setup and connection check

Started backend setup with Supabase and verified the project connection locally.

Completed in this step:
- created the Supabase project
- enabled the Data API
- enabled automatic RLS for safer defaults
- installed the Supabase client
- configured local environment variables for Supabase
- verified the connection with a temporary local test page

Key decisions:
- Supabase is the backend choice for v1 to keep persistence and future authentication simple
- sensitive credentials are kept out of the repository through `.env.local`
- only public client configuration is used in the frontend
- the connection check page was used only as a temporary verification step
- kept `goal` optional in the schema to support users who reflect on an unwritten or mental goal rather than a text goal stored in the app

Security baseline:
- keep `.env.local` out of git
- commit only `.env.example`
- do not expose service-role keys or database passwords
- rely on RLS as the default protection model for public-schema tables

### Update 6 — Row Level Security policies

Added Row Level Security policies for `daily_entries` in Supabase.

Completed in this step:
- enabled RLS on the `daily_entries` table
- added policies for `select`, `insert`, `update`, and `delete`
- restricted all row access to the authenticated owner of each entry

Key decisions:
- ownership is enforced at the database level through `user_id`
- users can only access their own entries
- row-level access is handled by Supabase Auth and RLS rather than frontend-only checks

### Update 7 — Supabase SSR client setup

Added the reusable Supabase SSR client utilities for Next.js.

Completed in this step:
- added the browser-side Supabase client
- added the server-side Supabase client
- configured the server client to read and write auth cookies

Key decisions:
- Supabase integration follows the SSR setup recommended for Next.js App Router
- browser and server code use separate client utilities
- cookie-based session handling is part of the backend/auth foundation

### Update 8 — Supabase SSR middleware

Added middleware for the Supabase SSR setup in Next.js.

Completed in this step:
- added a reusable `updateSession` proxy helper
- added root-level Next.js middleware
- configured cookie-based session refresh for server-side auth flows

Key decisions:
- the project follows the Supabase SSR guidance for Next.js as closely as possible
- auth session refresh is handled before server-side rendering
- browser, server, and middleware responsibilities are split into separate Supabase utilities

### Update 9 — Authentication

Implemented the first authentication flow using Supabase Auth with the SSR setup.

Completed in this step:
- added sign-up and login pages
- added email confirmation handling
- added sign-out support
- added a protected authenticated route
- verified server-side authenticated access through the Supabase SSR setup

Key decisions:
- v1 authentication uses email and password for a familiar and reliable product flow
- browser, server, and middleware work together through the Supabase SSR setup
- the auth structure leaves room for future extensions such as GitHub, Google, or magic link login

### Update 10 — Server-side data layer

Implemented the first server-only data layer for `daily_entries`.

Completed in this step:
- added separate server-side API files for reading and writing daily entries
- added mapping utilities to keep database naming inside the data layer
- kept `user_id` ownership derived from the authenticated session
- added unit tests for data mappers
- added unit tests for each server-side entry API file
- manually verified the real flow against Supabase

Added API functions:
- `getEntryByDate`
- `getEntriesByDateRange`
- `createDailyEntry`
- `updateDailyEntry`
- `upsertDailyEntry`

Key decisions:
- the data layer is server-only
- each API function lives in a separate file
- Supabase queries are centralized and not scattered across UI code
- camelCase app types are mapped to snake_case database fields inside the API layer
- authenticated ownership is enforced both by RLS and by deriving `user_id` from the server session

Verification:
- mapper logic is covered by unit tests
- read and write functions are covered by mocked Vitest unit tests
- the flow was manually verified against the real Supabase project

### Update 11 — Selective React Query integration

Integrated React Query for the interactive entry flows where client-managed server state improves the UX.

Completed in this step:
- added React Query provider setup
- added stable query keys for entries
- added client-facing API route handlers for entry queries and mutations
- added the first React Query hooks for interactive entry flows
- added and stabilized hook-level tests for the React Query layer

Added React Query pieces:
- `ReactQueryProvider`
- `queryClient`
- `entryQueryKeys`
- `useEntryByDate`
- `useEntriesByDateRange`
- `useUpsertDailyEntry`

Key decisions:
- the app keeps the server-only data layer as the core source of truth
- React Query is introduced selectively, not as the default for all data fetching
- route handlers bridge client hooks to the existing server-side data layer
- React Query is used where caching, mutation handling, and interactive updates will matter most in future issues

Implementation note:
- route handler naming must match the expected URL structure exactly (for example `by-date`, not `byDate`) to avoid HTML responses being returned to JSON-based hooks

Verification:
- provider setup is working
- route handlers are working
- React Query hooks are working
- hook-level tests are passing

### Update 12 — Morning form and initial UI styling

Added the first real daily check-in form and introduced a basic UI layer for the dashboard and authentication screens.

Completed in this step:
- added the morning check-in form
- preloaded today’s entry into the form
- used React Query for loading and saving the morning entry
- saved the form through `upsert` to support both create and update flows
- kept the goal optional and morning energy required
- added initial styling to the dashboard, morning form, login page, and sign-up page

Morning form behavior:
- loads today’s existing entry if one already exists
- pre-fills the goal and morning energy when data is available
- allows saving with only morning energy
- blocks submit if morning energy is not selected
- updates the existing entry for the same day instead of creating duplicates

UI decisions:
- kept the layout intentionally simple and calm
- styled the form with a card-based layout and clearer spacing hierarchy
- used lightweight Tailwind utility styling for inputs, buttons, and feedback states
- treated this as a baseline UI layer rather than final polish

Key decisions:
- morning check-in remains minimal by design
- notes are not included in this step
- goal text stays optional
- React Query is used for the interactive entry flow, while the rest of the app can still remain server-first where appropriate

### Update 13 — Evening form

Added the end-of-day reflection flow and completed the second half of the daily entry experience.

Completed in this step:
- added the evening reflection form
- preloaded today’s entry into the form
- used React Query for loading and saving the evening entry
- saved the form through `upsert` to support both create and update flows
- required the user to select goal completion, evening engagement, and evening productivity
- added focused component tests for the main evening form flows

Evening form behavior:
- loads today’s existing entry if one already exists
- pre-fills goal completion and evening reflection values when data is available
- blocks submit if any required evening field is missing
- updates the existing entry for the same day instead of creating duplicates
- allows evening reflection even if no written goal text was entered earlier

Testing scope:
- loading state while today’s entry is fetched
- preloading existing evening values
- required-field validation
- expected upsert payload
- success feedback
- error feedback

UI decisions:
- kept the evening form visually aligned with the morning form
- reused the same card-based layout and selectable option styling
- kept the reflection flow simple and focused rather than turning it into a larger journaling form

Key decisions:
- the evening form stays minimal by design
- notes are still excluded at this stage
- saving uses the same upsert-based daily-entry model as the morning flow
- the app now supports both morning and evening check-ins for the same day

### Update 14 — Daily flow

Implemented the first guided version of the dashboard flow so the app now adapts to the current state of today’s entry instead of always showing disconnected forms.

Completed in this step:
- added explicit workflow-completion fields for morning and evening check-ins
- updated the forms to support intentional completion
- added a `getDailyFlowState` helper to determine the current dashboard state
- added tests for the daily flow logic
- added a `DailyFlow` component to render the correct primary state for today
- added a completed-day summary state
- added focused component tests for the daily flow and completed summary

Flow logic:
- morning remains the primary state until the morning check-in is considered complete
- morning can count as complete when morning energy is set and the user explicitly finishes the check-in, or when morning energy is set and a goal is written
- evening becomes the primary state after morning is complete
- evening can count as complete when the goal outcome is set and the user explicitly finishes the reflection, or when goal outcome, evening engagement, and evening productivity are all set
- once evening is complete, the dashboard shows a completed summary state

Key decisions:
- the app should guide the user through a daily flow rather than always showing all forms equally
- completion is intentionally flexible and reflects real user behavior rather than a rigid wizard-like sequence
- morning and evening forms can still support imperfect usage while the dashboard presents one clear primary next step
- the completed state is now a first-class part of the product flow

Testing scope:
- daily flow state helper behavior
- dashboard flow state rendering
- completed summary rendering
- explicit completion logic for morning and evening flows

Result:
- the dashboard now behaves more like a real product experience and less like a collection of independent forms

### Update 15 — Dashboard

Built the first product-style dashboard around the guided daily flow.

Completed in this step:
- added a dedicated dashboard header
- added supporting dashboard cards for today status and product framing
- updated the dashboard layout so the daily flow is the main content area
- added a reusable `useTodayEntry` hook for client-side “today” widgets
- added a today-entry widget to show a lightweight snapshot of the current stored entry
- added focused tests for dashboard components and the today-entry widget

Added dashboard pieces:
- `DashboardHeader`
- `TodayStatusCard`
- `DashboardIntroCard`
- `TodayEntryWidget`
- `useTodayEntry`

Key decisions:
- the dashboard should focus primarily on today rather than trying to preview all future features at once
- the guided daily flow remains the main action area
- supporting cards provide context without distracting from the current day
- client-side dashboard widgets can use `useTodayEntry` instead of duplicating date logic

Verification:
- dashboard flow states still render correctly inside the new layout
- status card and summary state are covered by tests
- the today-entry widget is covered by focused component tests
- the `useTodayEntry` hook is covered by hook tests

Result:
- the dashboard now feels more like a real signed-in home screen and less like a page that simply hosts separate forms

Next up:
- Issue 12 — UX states

## License

This project is proprietary and protected under a custom license.

The code, product concept, architecture, and related materials may not be copied,
reused, redistributed, modified, forked, or commercially used without prior
written permission from the author.

Suggestions and feedback are welcome through issues and discussions.