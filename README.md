# Appointment Booking System

A modern full-stack appointment booking MVP built with Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

## Features

- Service catalog with prices and durations
- Staff selection
- Date and time-slot booking flow
- Customer details form
- Admin dashboard for appointment status tracking
- API route for appointment creation
- Prisma schema for users, services, staff, availability, and appointments

## Getting Started

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

Open `http://localhost:3000`.

## Database

Set `DATABASE_URL` in `.env` to your PostgreSQL connection string.

```bash
npm run prisma:push
```
# Appointment-booking-system
