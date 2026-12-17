# Routewise — Cab Agency Management

Cab agency website and operations workspace built with Next.js App Router, TypeScript, Tailwind CSS and MongoDB/Mongoose.

## Local setup

Requirements: Node.js 20.9+ and MongoDB Atlas (or local MongoDB).

```bash
git clone https://github.com/Malek-Furkan/Cab-agency.git
cd Cab-agency
npm install
cp .env.example .env.local
```

Set your own `MONGODB_URI` in `.env.local`. For local development only, `ADMIN_DEV_BYPASS=true` can open the dashboard without login. This bypass is disabled in production. Production must use a strong `AUTH_SECRET` (32+ characters), `ADMIN_EMAIL` and a bcrypt `ADMIN_PASSWORD_HASH` generated using `npm run setup:admin`.

Run `npm run dev` and open http://localhost:3000. Admin login: http://localhost:3000/admin/login.

## Demo inventory and records

After MongoDB is configured:

```bash
npm run seed:demo
```

This repeatable seed inserts sample fleet vehicles, demo driver/customer profiles, sample bookings, a payment and operating expenses. Demo data is fictional and must not be represented as actual customer or operational records. The public fleet reads vehicles marked available from MongoDB; when the database is empty or unavailable, the fleet catalogue is illustrative.

## Implemented workflows

- Public trip request form with MongoDB booking persistence and reference number.
- Live public fleet inventory endpoint for vehicles marked available, with catalogue fallback.
- Vehicle detail pages for catalogue and database-listed vehicles.
- Protected admin workspace with HTTP-only signed session cookie, environment admin login and additional admin registration restricted to an authenticated admin.
- Dashboard totals from MongoDB: bookings, pending requests, available vehicles, drivers, customers, paid collections and recorded expenses.
- Vehicle CRUD, registration number uniqueness and availability state.
- Driver onboarding with profile/contact details and licence metadata.
- Customer directory aggregated from booking phone numbers and booking history counts.
- Admin-created bookings, driver/vehicle assignment, fare entry and trip status workflow.
- Assignment checks for vehicle/driver overlaps against other active trips.
- Payment recording against bookings, payment status tracking and printable trip statements.
- Expense entry by category and optional vehicle association.
- Six-month reports for booking volume, recorded collections, expenses, booking status and popular routes, with CSV export.

## Important operational limitations

- No payment gateway is connected. Payment records are manual entries; the app does not collect money online or verify UPI/card transfers.
- Printable statements are not statutory GST tax invoices. Add legal entity, GST and tax calculations before using them for tax compliance.
- Driver documents are currently metadata fields only. No private document upload/storage is enabled.
- Live fleet status is database-backed, but a vehicle marked available is not a guarantee for a specific time window until a booking is checked and allocated.
- Demo images and rates are illustrative. Confirm actual vehicle ownership, registration, rates, operating rules and contact details.
- Public booking records are stored as requests; staff must confirm the trip and final fare.
- Before production, add rate limiting, audit trails, automated tests, backups, privacy/retention controls, stronger permission roles and document storage with private access controls.

Never commit `.env.local`, database credentials, real customer data or passwords.
