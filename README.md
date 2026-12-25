# Leave Management System

## Overview
A web app where employees apply for leave and an admin approves or rejects it.

## Features
Employee login, apply leave, approve/reject, leave history, balance tracking, admin dashboard.

## Architecture
Static single-page app. `index.html` (structure) → `app.js` (logic) → browser `localStorage` (data). No server.

## Tech stack
HTML, CSS, JavaScript. No libraries, no build step.

## Setup
Clone the repository and open `index.html` in a browser.

Demo accounts: `asha / 1234`, `ravi / 1234`, `admin / admin`.

## Environment variables
None.

## API details
There is no HTTP API. The data layer in `app.js`:

| Function | Purpose |
|---|---|
| `load()` | Returns all leave records |
| `save(list)` | Stores all leave records |
| `balance(user)` | Returns remaining days |
| `usedDays(user, statuses)` | Returns days in the given statuses |

Record: `{ user, from, to, days, reason, status }`

## Limitations
Demo only. Passwords are visible in the source code, and data stays in one browser. Production would need a backend, a database and server-side authentication.
Leave is counted in calendar days.

## Live URL
https://github.com/ayaan4545ayaan-star/Leave-management-system#live-url
