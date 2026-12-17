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

Fill these values in `.env.local`:

- `MONGODB_URI`: your real MongoDB connection string.
- `ADMIN_EMAIL`: the email you want to use for admin login.
- `ADMIN_PASSWORD_HASH`: generate with `node -e "require('bcryptjs').hash('Choose-A-Strong-Password',12).then(console.log)"`.
- `AUTH_SECRET`: generate with `openssl rand -base64 32`.

Then run:

```bash
npm run dev
```

Open http://localhost:3000 for the public website and http://localhost:3000/admin/login for the admin login.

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
