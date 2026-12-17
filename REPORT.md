# Technical Report: Project Scope Builder

## Problem
Cynbit's contact form asks for name, email, optional company and industry, and a free-text message. A blank box gives a visitor little help describing a project. This is a hypothesis from reviewing the page, not a measured finding.

## Solution
A guided form produces an editable brief with a suggested scope and discovery-call questions, then saves it for the team.

## Stack and reasons
- HTML, CSS, JavaScript: small, fast, no build step.
- Vercel serverless function: keeps the database key off the browser.
- Supabase Postgres: hosted database with a REST API.

## Implementation
- `brief.js` holds validation and brief generation, shared by browser and server.
- `api/leads.js` saves leads (POST) and lists them (GET, password required).
- Row level security blocks public database access. A hidden field traps simple bots.
- The brief is rule-based, so it is predictable and needs no AI key.

## Results
Tested the deployed app. Creating and saving a brief worked, and the saved lead appeared in the admin view. A wrong password was rejected. The first save failed with a 403 "permission denied for table leads" error. Granting select and insert to service_role fixed it.

## Limitations and next steps
No rate limiting, email notification or real admin accounts. Scope suggestions are generic templates. Conversion impact is unmeasured; it would need an A/B test.
