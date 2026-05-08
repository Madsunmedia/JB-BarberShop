# ANTIGRAVITY_SESSIONS.md
## Copy-Paste Prompts for Each Antigravity IDE Session
## Use Claude Opus 4.6 for all sessions

---

## ⚠️ BEFORE EVERY SESSION — PASTE THIS FIRST:

```
You are building the JB Barbershop website in Lethbridge, Alberta, Canada.
Read MASTER_PROMPT.md and CONTENT.md before doing anything.
The tech stack is Next.js 14 App Router + TypeScript + Tailwind CSS + Prisma + PostgreSQL.
Brand colors: Background #1A1A1A, Gold #C9A84C, White #FFFFFF.
All real business data is in CONTENT.md. Use it — never invent data.
Now read the task for this session below.
```

---

## SESSION 1 — Phase A: Foundation Setup

```
Read MASTER_PROMPT.md Phase A. Your tasks are:

1. Initialize the Next.js 14 project with TypeScript, Tailwind, and App Router.
2. Configure Tailwind with the brand colors from CONTENT.md design tokens section.
3. Set up Google Fonts: Playfair Display for headings, Inter for body.
4. Install all dependencies listed in TASK.md Phase A.
5. Create the .env.local file using ENV_TEMPLATE.txt as the template.
6. Set up Prisma with the schema from CONTENT.md Prisma Schema Reference section.
7. Create these global UI components: Button (primary/secondary/ghost), ServiceCard, ReviewCard.
8. Create the Navbar and Footer components with all real data from CONTENT.md.
9. Create the root layout.tsx wrapping all pages.
10. Confirm the dev server runs at localhost:3000 with no errors.

Complete all tasks. Show me the final file structure when done.
```

---

## SESSION 2 — Phase B: Homepage

```
Phase A is complete. The project is set up with Tailwind, brand colors, Prisma, Navbar, and Footer.

Read MASTER_PROMPT.md Phase B. Build the complete homepage at /app/page.tsx.

Build each section in order:
1. HeroSection — full screen, dark bg, headline, 2 CTAs
2. TrustBar — 4 trust signals
3. ServicesPreview — 6 service cards from CONTENT.md services list
4. WhyChooseUs — 3 columns
5. ReviewsCarousel — create /api/reviews route pulling from Google Places API, fallback to CONTENT.md reviews
6. QuickBookingBanner — gold CTA strip
7. GalleryPreview — 3x2 grid
8. LocationHours — Google Maps embed + hours from CONTENT.md

Add the JSON-LD schema from SEO_STRATEGY.md Page 1 section.
Add the meta title and description from SEO_STRATEGY.md Page 1 section.

Show me the homepage on mobile and desktop when complete.
```

---

## SESSION 3 — Phase C: All Inner Pages

```
Phases A and B are complete. Homepage is live.

Read MASTER_PROMPT.md Phase C. Build all 5 inner pages:

1. /services — All 12 services from CONTENT.md, category filter tabs, SEO meta from SEO_STRATEGY.md
2. /gallery — Masonry grid with all Setmore images
3. /about — Jeet's story, team, brand values
4. /reviews — All Google reviews paginated, star filter
5. /contact — Contact form, hours, map, click-to-call

For each page add:
- Unique title and meta description from SEO_STRATEGY.md
- Canonical URL
- BreadcrumbList schema

Also create /api/contact route that emails ijbbarbershop@gmail.com.

When done, verify all nav links work and each page is accessible.
```

---

## SESSION 4 — Phase D: Booking System

```
Phases A, B, C are complete. All pages are live.

Read MASTER_PROMPT.md Phase D carefully. Build the complete 3-step booking system.

CRITICAL REQUIREMENTS:
- Maximum 3 steps (Service → Date/Time → Details+Confirm)
- After booking: save to DB, send WhatsApp to +14039297321, send SMS to customer
- Use CallMeBot API first (free), Twilio as fallback, email as final fallback
- Booking success screen must show address and "Add to Calendar" button

Files to create:
1. /app/book/page.tsx — 3-step wizard
2. Step components for each of the 3 steps
3. /api/booking/availability/route.ts — returns available slots
4. /api/booking/create/route.ts — saves booking, triggers notifications
5. /lib/whatsapp.ts — CallMeBot + Twilio fallback
6. /lib/sms.ts — Twilio SMS to customer
7. /lib/email.ts — Gmail SMTP fallback
8. /lib/ics.ts — calendar file generator

Use WhatsApp template from CONTENT.md for the owner notification.
Use SMS template from CONTENT.md for the customer confirmation.

Test by making a complete booking end-to-end and confirming the WhatsApp fires.
```

---

## SESSION 5 — Phase E: Admin Panel (Part 1 — Core)

```
Phases A–D are complete. Booking system works.

Read MASTER_PROMPT.md Phase E. Build the admin panel foundation first:

1. Set up NextAuth with credentials provider at /api/auth/[...nextauth]
2. Create /admin/login page
3. Create /admin/layout.tsx with sidebar navigation (all 9 sections) — protect all /admin routes
4. Build /admin (Dashboard Overview) — today's bookings, weekly revenue, client count, today's timeline, quick actions
5. Build /admin/appointments — table, filters, Mark Complete, Cancel, Add Walk-in
6. Create /api/admin/appointments route (GET list, PATCH status)
7. Build /admin/clients — CRM table, click-through to history, notes, send message button
8. Create /api/admin/clients route

Make sure unauthenticated users are redirected from all /admin routes.
Test: Login works. Appointments created in booking flow appear in admin table.
```

---

## SESSION 6 — Phase E: Admin Panel (Part 2 — Growth Tools)

```
Admin panel foundation (auth, appointments, clients) is working.

Continue Phase E — build the growth tools:

1. /admin/sms-broadcast — message composer, audience selector (all/recent/winback/manual), 4 templates from CONTENT.md, schedule option, preview with recipient count, send button, campaign history table
2. /api/admin/broadcast — sends SMS via Twilio to selected audience, logs to DB
3. /admin/reviews — pull Google reviews via Places API, review request generator, per-client "Send Review Request SMS" button
4. /admin/services — full CRUD table, drag-to-reorder, active/inactive toggle
5. /api/admin/services — GET, POST, PATCH, DELETE
6. /admin/schedule — visual weekly calendar, toggle day off, block time ranges
7. /admin/offers — create promo banners, toggle active/inactive, expiry date
8. Connect active offers to the homepage — if an offer is active in DB, show gold banner at top of public homepage
9. /admin/analytics — charts: bookings/week, revenue/week, top services pie chart, busy hours heatmap
10. /admin/settings — update hours, notification number, booking limits, appointment buffer

Test: Create a service in admin → it appears on public /services page. Activate an offer → banner shows on homepage. Deactivate → banner disappears.
```

---

## SESSION 7 — Phase F: SEO + Blog + Technical

```
Phases A–E are all complete. Full site and admin panel are working.

Read MASTER_PROMPT.md Phase F and SEO_STRATEGY.md.

Implement everything in this order:

1. /app/sitemap.ts — dynamic sitemap with all pages + published blog posts
2. /app/robots.ts — allow all, disallow /admin
3. Add Open Graph + Twitter Card meta to ALL pages
4. Verify canonical URLs on every page
5. Add all schemas from SEO_STRATEGY.md: LocalBusiness+BarberShop on homepage, Service schema on /services, BreadcrumbList on inner pages, AggregateRating
6. Audit all image alt tags — add location keywords where missing
7. Build /app/blog/page.tsx — listing page with categories and search
8. Build /app/blog/[slug]/page.tsx — article page with "Book Now" CTA after content
9. Build /admin/blog — CMS for creating, editing, publishing blog posts
10. Build /api/admin/blog — CRUD for blog posts
11. Seed the 6 blog post drafts from SEO_STRATEGY.md with proper title/slug/meta/content structure
12. Add internal links per the Internal Link Map in SEO_STRATEGY.md
13. Run Lighthouse audit in Chrome DevTools — fix everything below 90

Final check: Verify sitemap.xml loads, robots.txt loads, no console errors. Submit to Google Search Console.
```

---

## SESSION 8 — FINAL: QA, Polish & Launch Prep

```
All 6 phases are complete. Run final quality assurance.

1. Test complete booking flow: Service select → Date pick → Fill details → Confirm → Check WhatsApp received + SMS received + booking in admin panel
2. Test admin login/logout
3. Test SMS broadcast: Send to "All Clients" test — confirm Twilio delivery
4. Test Google Reviews API: Confirm reviews carousel shows real data
5. Test sitemap: Visit /sitemap.xml — all pages listed
6. Test all mobile breakpoints: 375px, 414px, 768px
7. Test dark mode compatibility
8. Run npm run build — fix any TypeScript or ESLint errors
9. Check Lighthouse scores: must be 90+ for Performance, SEO, Accessibility, Best Practices
10. Check all meta titles and descriptions are unique per page
11. Test contact form: Submit → Confirm email arrives at ijbbarbershop@gmail.com
12. Final style pass: Ensure all CTAs are gold, all cards are consistent, spacing is uniform
13. Create a .env.production template for handover
14. Write client handover notes: how to add a service, how to send broadcast SMS, how to manage bookings

Provide a final launch checklist when done.
```
