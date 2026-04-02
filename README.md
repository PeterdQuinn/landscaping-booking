# TerraCraft — Landscaping Booking System POC

A full proof-of-concept booking platform for landscaping companies. Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Shadcn/ui** component patterns.

Demo the complete customer journey: landing page → service selection → booking flow → confirmation → admin dashboard with company targeting pipeline.

---

## Quick Start (Run Locally)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

That's it. No env variables, no database, no API keys needed.

---

## Demo Walkthrough

Use this sequence when presenting:

### 1. Landing Page → `localhost:3000`
- Hero with services overview, stats, testimonials
- Click any service card or "Book Now" to enter booking flow

### 2. Booking Flow → `localhost:3000/book`
- **Step 1:** Select a service (6 options, pre-selectable via URL param)
- **Step 2:** Pick date from next 14 days + available time slots
- **Step 3:** Enter customer details, company name, property size
- **Step 4:** Review everything → Confirm

### 3. Confirmation → `localhost:3000/confirmation`
- Booking ID generated, confirmation summary displayed
- Links to book another service or view dashboard

### 4. Admin Dashboard → `localhost:3000/dashboard`
- **Bookings tab:** View all bookings, filter by status, search, expand for details
- **Target Companies tab:** Kanban pipeline (Prospect → Contacted → Proposal → Won)
- **Analytics tab:** Revenue charts, booking volume, service breakdown

### Pro tip for demos
Link directly to a pre-selected service:
```
localhost:3000/book?service=landscape-design
localhost:3000/book?service=commercial
```

---

## Target Companies (Pipeline)

The dashboard includes a B2B pipeline tracker with 6 demo companies across stages:

| Company | Industry | Est. Value | Stage |
|---------|----------|-----------|-------|
| Meridian Property Group | Property Mgmt | $48K/yr | Proposal |
| Sonoran Heights HOA | HOA | $36K/yr | Contacted |
| Arcadia Commercial Partners | Commercial RE | $72K/yr | Prospect |
| Pinnacle Resort & Spa | Hospitality | $55K/yr | Won |
| Valley Health Systems | Healthcare | $28K/yr | Contacted |
| Cactus Unified School District | Education | $95K/yr | Prospect |

Click any card to expand details, notes, and action buttons.

---

## Deploy to Vercel

```bash
# Option A: Vercel CLI
npm i -g vercel
vercel

# Option B: Git push
# 1. Push to GitHub
git init && git add . && git commit -m "init"
gh repo create landscaping-booking --public --push

# 2. Go to vercel.com/new
# 3. Import the repo
# 4. Click Deploy — zero config needed
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout + fonts
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Tailwind + CSS variables
│   ├── book/
│   │   └── page.tsx        # 4-step booking wizard
│   ├── confirmation/
│   │   └── page.tsx        # Booking confirmation
│   ├── dashboard/
│   │   └── page.tsx        # Admin: bookings + pipeline + analytics
│   └── api/
│       └── bookings/
│           └── route.ts    # REST endpoint (in-memory)
├── components/
│   └── ui/                 # Shadcn-pattern components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── textarea.tsx
│       └── badge.tsx
├── lib/
│   ├── utils.ts            # cn() helper
│   └── data.ts             # Types, services, mock data
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Tech Stack

- **Next.js 14** — App Router, Server Components, API Routes
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling with CSS variables
- **Shadcn/ui patterns** — Radix UI primitives + CVA variants
- **Vercel** — Zero-config deployment

---

## Customization

**Change branding:** Edit CSS variables in `app/globals.css` (--primary, --secondary, fonts)

**Add/edit services:** Modify `SERVICES` array in `lib/data.ts`

**Add target companies:** Modify `TARGET_COMPANIES` array in `lib/data.ts`

**Connect real database:** Replace in-memory arrays with Prisma/Drizzle + your DB of choice

---

## License

Demo / POC — use freely.
