# DiagnoEase

DiagnoEase is a diagnostic-center management application built with Next.js,
TypeScript, Firebase Authentication, React Query, Stripe, and Tailwind CSS.

## Features

- User registration, login, password reset, and Google authentication
- User profiles with blood group, district, and upazila information
- Diagnostic test browsing, booking, payment, and result access
- Appointment management and PDF report generation
- Admin tools for tests, reservations, users, banners, and statistics
- Responsive layouts for public pages and role-protected dashboards

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and provide the required Firebase,
   API, ImgBB, and Stripe values.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```

The production build uses Next.js static export and writes to `out/`, which is
configured as the Firebase Hosting public directory.
