# Business Requirements Document: Leave Management System

## Objective
Replace manual leave requests with a simple, trackable web process.

## Users
- Employee: logs in, applies for leave, views history and balance.
- Admin: views the dashboard, approves or rejects requests.

## Functional requirements
1. Users log in with a username and password.
2. Employees apply with a start date, end date and reason.
3. New requests are Pending; the admin marks them Approved or Rejected.
4. Each employee has 20 days; approved leave reduces the balance.
5. Invalid dates, overlapping requests and requests over the balance are blocked.

## Non-functional requirements
Works on desktop and mobile browsers. No installation.

## Out of scope
Server-side security, shared database, holidays, notifications.

## Deployment
- **Hosting:** Vercel (static site).
- **Approach:** Vercel deploys from the GitHub repository; no build command.
- **Required services:** GitHub and Vercel accounts.
- **Deploy:** push the files to GitHub, then in Vercel choose Add New → Project, import the repository, keep the preset "Other" and click Deploy.
- **Update:** push a commit to the main branch; Vercel redeploys automatically.
- **Live URL:** https://github.com/ayaan4545ayaan-star/Leave-management-system#live-url
