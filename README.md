# Routewise — Cab Agency Management

Cab agency website and operations dashboard built with Next.js App Router, TypeScript, Tailwind CSS and MongoDB/Mongoose.

## Local setup

Requirements: Node.js 20.9+ and a MongoDB Atlas cluster (or local MongoDB).

```bash
git clone https://github.com/Malek-Furkan/Cab-agency.git
cd Cab-agency
npm install
cp .env.example .env.local
```

Set your real `MONGODB_URI` in `.env.local`. For local development only, add:

```env
ADMIN_DEV_BYPASS=true
```

Then run `npm run dev` and open http://localhost:3000/admin. The dashboard opens directly without a password in development. This bypass is explicitly disabled in production; production deployments must use the normal admin email, bcrypt password hash and AUTH_SECRET login flow. Do not deploy with password-free admin access.

## Insert realistic demo records

After MongoDB is configured, run:

```bash
npm run seed:demo
```

The script inserts or updates sample fleet vehicles with image URLs, demo driver/customer accounts, bookings, one payment and sample expenses. It is designed to be repeatable. Demo people use the example.com domain and are not real customers. Do not use demo records as real business records.

## Current features

- Responsive public cab agency landing page and ride request form.
- MongoDB booking creation API with Zod validation and unique booking reference.
- Admin login using environment-configured email and bcrypt password hash.
- HTTP-only, same-site admin session cookie.
- Protected admin dashboard and navigation.
- Live dashboard totals from MongoDB.
- Booking list, status filter and status updates.
- Vehicle CRUD with category, fuel, seat count, per-km rate, availability and image URL.
- Driver/customer directories.
- Payments and expenses reporting views.
- Database health endpoint at `/api/health`.

## Notes and next work

- MongoDB is not pre-connected by this repository: you must supply your own Atlas URI in `.env.local`. No database password is stored in GitHub.
- Admin authentication is a simple single-admin environment credential flow, not a multi-admin user management system.
- Driver/customer directories are read-only at present; registration and role management APIs remain to be implemented.
- Payment/expense pages are reporting views; create/edit workflows and payment gateway integration remain future work.
- Add rate limiting, CSRF/origin protections, audit logging, automated tests, backups and privacy/retention controls before production deployment.
- Replace Routewise branding, demo contact information and sample vehicle images with your agency's real details and licensed images.

Never commit `.env.local`, real passwords, or database credentials.
