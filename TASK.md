# TASK.md — JB Barbershop Website Project
## Antigravity IDE Task Tracker | Updated: April 2026

---

## 📋 HOW TO USE THIS FILE
- Paste the relevant phase's tasks into Antigravity at the start of each session
- Mark tasks [x] as you complete them
- Never skip a task — each one is a dependency for the next
- If Antigravity loses context, paste the PROJECT CONTEXT block from MASTER_PROMPT.md first

---

## ✅ PHASE A — Foundation & Branding Setup
**Estimated time: 2–3 hours**
**Paste into Antigravity:** "Start Phase A. Read MASTER_PROMPT.md Phase A instructions."

- [ ] A1. Initialize Next.js 14 project with TypeScript, Tailwind CSS, App Router
- [ ] A2. Install dependencies: prisma, @prisma/client, next-auth, twilio, nodemailer, lucide-react, framer-motion, react-hot-toast, @tanstack/react-query
- [ ] A3. Configure tailwind.config.ts with brand colors (charcoal #1A1A1A, gold #C9A84C, white #FFFFFF)
- [ ] A4. Set up Google Fonts: Playfair Display (headings) + Inter (body) in layout.tsx
- [ ] A5. Create .env.local with all placeholders (see ENV_TEMPLATE.txt)
- [ ] A6. Initialize Prisma with PostgreSQL — write schema for: Booking, Client, Service, Review, Campaign, BlogPost, Offer
- [ ] A7. Run prisma migrate dev — confirm DB connects
- [ ] A8. Create /components/ui/Button.tsx — variants: primary (gold), secondary (outline), ghost
- [ ] A9. Create /components/ui/ServiceCard.tsx — image, name, duration, price, CTA button
- [ ] A10. Create /components/ui/ReviewCard.tsx — stars, name, text, date
- [ ] A11. Create /components/layout/Navbar.tsx — logo left, nav links center, "Book Now" CTA right, mobile hamburger menu
- [ ] A12. Create /components/layout/Footer.tsx — logo, links, hours, address, phone, email, Google Maps embed, copyright
- [ ] A13. Create /app/layout.tsx — wraps all pages with Navbar + Footer + global styles
- [ ] A14. Create /lib/constants.ts — export all business data (name, phone, address, hours, email)
- [ ] A15. Test: Run dev server. Confirm Navbar + Footer render on localhost. Confirm DB ping works.

**Phase A done when:** Site loads at localhost:3000, shows nav + footer, no TypeScript errors.

---

## ✅ PHASE B — Homepage
**Estimated time: 4–5 hours**
**Paste into Antigravity:** "Phase A is complete. Start Phase B. Build the homepage as described in MASTER_PROMPT.md Phase B."

- [ ] B1. Create /app/page.tsx — homepage route
- [ ] B2. Build HeroSection component — full screen, headline, 2 CTAs, background overlay, mobile optimized
- [ ] B3. Build TrustBar component — 4 trust signals in horizontal strip
- [ ] B4. Build ServicesPreview component — 6 service cards, link each to /book?service=[id]
- [ ] B5. Build WhyChooseUs component — 3 columns with icons
- [ ] B6. Create /app/api/reviews/route.ts — fetches Google Places reviews using NEXT_PUBLIC_GOOGLE_PLACES_API_KEY and place ID
- [ ] B7. Build ReviewsCarousel component — auto-rotating slider, pulls from API, falls back to CONTENT.md reviews
- [ ] B8. Build QuickBookingBanner component — gold CTA banner
- [ ] B9. Build GalleryPreview component — 3x2 grid with 6 images, links to /gallery
- [ ] B10. Build LocationHours component — Google Maps embed left, hours + contact right
- [ ] B11. Add JSON-LD schema to homepage (LocalBusiness + BarberShop type)
- [ ] B12. Add meta title + description to /app/page.tsx using Next.js Metadata API
- [ ] B13. Test: All sections render, reviews carousel auto-rotates, "Book Now" buttons link correctly, mobile layout is clean

**Phase B done when:** Homepage looks premium on both desktop and mobile. All 8 sections visible.

---

## ✅ PHASE C — Inner Pages
**Estimated time: 5–6 hours**
**Paste into Antigravity:** "Phases A and B are complete. Start Phase C. Build all inner pages per MASTER_PROMPT.md Phase C."

- [ ] C1. Create /app/services/page.tsx — full services page with all 12 services
- [ ] C2. Add category filter tabs: Haircuts | Beard & Shave | Specialty | Kids & Seniors
- [ ] C3. Write compelling 2-sentence descriptions for each of the 12 services
- [ ] C4. Add unique SEO meta for /services page
- [ ] C5. Create /app/gallery/page.tsx — masonry grid, all Setmore images via Next.js Image
- [ ] C6. Add "Submit Your Look" Instagram CTA on gallery page
- [ ] C7. Create /app/about/page.tsx — Jeet's story, team section, brand values
- [ ] C8. Create /app/reviews/page.tsx — all Google reviews paginated, star filter, sort options
- [ ] C9. Create /app/contact/page.tsx — contact form, hours, map, click-to-call, WhatsApp chat button
- [ ] C10. Create /app/api/contact/route.ts — handles contact form, emails to ijbbarbershop@gmail.com
- [ ] C11. Add unique SEO meta + canonical URL to every page
- [ ] C12. Add BreadcrumbList schema to all inner pages
- [ ] C13. Test: All pages load, contact form submits, mobile nav links work

**Phase C done when:** All 5 inner pages work, contact form sends email, no broken links.

---

## ✅ PHASE D — Booking System + WhatsApp
**Estimated time: 6–8 hours**
**Paste into Antigravity:** "Phases A, B, C are complete. Start Phase D. Build the 3-step booking system per MASTER_PROMPT.md Phase D."

- [ ] D1. Create /app/book/page.tsx — 3-step booking wizard wrapper with step indicator
- [ ] D2. Build Step1ServiceSelect component — service grid, auto-select if ?service= param in URL, add-on option
- [ ] D3. Build Step2DateTimePicker component — calendar, available slots from DB, block booked times + business hours
- [ ] D4. Create /app/api/booking/availability/route.ts — returns available time slots for a given date
- [ ] D5. Build Step3CustomerDetails component — 3 fields: name, phone, email (optional), booking summary
- [ ] D6. Create /app/api/booking/create/route.ts — saves booking to DB, triggers notifications
- [ ] D7. Create /lib/whatsapp.ts — WhatsApp notification function using CallMeBot API (free) with Twilio fallback
- [ ] D8. Create /lib/sms.ts — SMS confirmation to customer using Twilio
- [ ] D9. Create /lib/email.ts — email fallback using nodemailer + Gmail SMTP
- [ ] D10. Build BookingConfirmation component — success screen with details, address, "Add to Calendar" button
- [ ] D11. Create /lib/ics.ts — generates .ics calendar file for download
- [ ] D12. Test WhatsApp notification: Make a test booking, confirm owner receives WhatsApp message
- [ ] D13. Test SMS: Confirm customer receives SMS confirmation
- [ ] D14. Test cancellation: Cancel a booking, confirm cancellation WhatsApp fires
- [ ] D15. Add SEO meta to /book page
- [ ] D16. Test full booking flow on mobile: complete 3 steps under 90 seconds

**Phase D done when:** End-to-end booking works. Owner gets WhatsApp. Customer gets SMS. Booking saved in DB.

---

## ✅ PHASE E — Admin Dashboard
**Estimated time: 8–10 hours**
**Paste into Antigravity:** "Phases A–D are complete. Start Phase E. Build the full admin panel per MASTER_PROMPT.md Phase E."

- [ ] E1. Set up NextAuth at /app/api/auth/[...nextauth]/route.ts — credentials provider, admin email/password from env
- [ ] E2. Create /app/admin/layout.tsx — sidebar nav, auth protection (redirect to /admin/login if not authenticated)
- [ ] E3. Create /app/admin/login/page.tsx — clean login page
- [ ] E4. Create /app/admin/page.tsx — Dashboard Overview (today's bookings, weekly revenue, total clients, avg rating, today's timeline, quick actions)
- [ ] E5. Create /app/admin/appointments/page.tsx — full appointments table, filters, Mark Complete + Cancel actions
- [ ] E6. Create /app/api/admin/appointments/route.ts — GET all, PATCH status update
- [ ] E7. Create /app/admin/clients/page.tsx — CRM table, click to view history, notes, send message button
- [ ] E8. Create /app/api/admin/clients/route.ts — GET all clients with visit stats
- [ ] E9. Create /app/admin/sms-broadcast/page.tsx — message composer, audience selector, template library, schedule option, preview, send, history table
- [ ] E10. Create /app/api/admin/broadcast/route.ts — sends SMS to selected audience via Twilio, logs campaign to DB
- [ ] E11. Create /app/admin/reviews/page.tsx — all Google reviews, flag, respond (opens GMB), review request generator, send review request SMS per client
- [ ] E12. Create /app/admin/services/page.tsx — CRUD table, drag-to-reorder, active/inactive toggle
- [ ] E13. Create /app/api/admin/services/route.ts — GET, POST, PATCH, DELETE services
- [ ] E14. Create /app/admin/schedule/page.tsx — visual weekly calendar, toggle day off, block time range
- [ ] E15. Create /app/admin/offers/page.tsx — create promo banner, toggle active, set expiry date
- [ ] E16. Connect active offers to homepage — if active offer exists in DB, show gold banner at top of homepage
- [ ] E17. Create /app/admin/analytics/page.tsx — charts: bookings/week, revenue/week, top services, busy hours heatmap, retention rate
- [ ] E18. Create /app/admin/settings/page.tsx — update all settings stored in DB/env
- [ ] E19. Test all admin routes are protected (unauthenticated user gets redirected)
- [ ] E20. Test: Create a service from admin → appears on public services page. Activate an offer → banner appears on homepage.

**Phase E done when:** All 9 admin sections work. Services CRUD reflects live. Offer banner appears/disappears. SMS broadcast sends.

---

## ✅ PHASE F — SEO + Blog + Technical Optimization
**Estimated time: 4–5 hours**
**Paste into Antigravity:** "Phases A–E are complete. Start Phase F. Implement full SEO strategy per MASTER_PROMPT.md Phase F."

- [ ] F1. Create /app/sitemap.ts — dynamic sitemap including all pages + published blog posts
- [ ] F2. Create /app/robots.ts — allow all, disallow /admin
- [ ] F3. Add Open Graph + Twitter Card meta to all pages using Next.js Metadata API
- [ ] F4. Add canonical URLs to all pages
- [ ] F5. Add LocalBusiness + BarberShop JSON-LD to homepage (verify with Google Rich Results Test)
- [ ] F6. Add BreadcrumbList schema to services, gallery, about, reviews, contact pages
- [ ] F7. Add Service schema for each of the 12 services on the services page
- [ ] F8. Add AggregateRating schema using real review data (5.0 rating, 19 reviews minimum)
- [ ] F9. Ensure all img alt tags include location keywords (e.g., "men's skin fade haircut Lethbridge Alberta")
- [ ] F10. Run Lighthouse audit — fix anything below 90 for Performance, Accessibility, SEO, Best Practices
- [ ] F11. Create /app/blog/page.tsx — blog listing page with categories, search
- [ ] F12. Create /app/blog/[slug]/page.tsx — individual blog post with SEO meta + "Book Now" CTA
- [ ] F13. Create /app/admin/blog/page.tsx — admin blog CMS (create, edit, publish, delete posts)
- [ ] F14. Create /app/api/admin/blog/route.ts — CRUD for blog posts
- [ ] F15. Seed 6 blog post drafts from the articles listed in MASTER_PROMPT.md Phase F
- [ ] F16. Add internal links: homepage services → /services, each service → /book?service=[id], blog posts → related service pages
- [ ] F17. Verify sitemap includes all published blog posts
- [ ] F18. Final test: Google Rich Results Test passes for homepage. Lighthouse score 90+ all categories.

**Phase F done when:** Sitemap works. Lighthouse 90+. Schema validates. Blog CMS works in admin.

---

## 🚀 LAUNCH CHECKLIST
Run this before going live:

- [ ] L1. Set all production environment variables in hosting platform (Vercel/Railway)
- [ ] L2. Point domain jbbarbershop.ca to production deployment
- [ ] L3. Set up SSL certificate (auto on Vercel)
- [ ] L4. Run production build — 0 TypeScript errors, 0 ESLint errors
- [ ] L5. Test complete booking flow in production environment
- [ ] L6. Test WhatsApp notification in production
- [ ] L7. Submit sitemap to Google Search Console
- [ ] L8. Set up Google Analytics 4 on the site
- [ ] L9. Verify Google Business Profile shows website URL correctly
- [ ] L10. Test all admin functions in production
- [ ] L11. Test site on iPhone Safari, Android Chrome, and desktop Chrome
- [ ] L12. Send client a video walkthrough of the admin panel
- [ ] L13. Hand over "Admin Quick Guide" PDF to client

---

## 📦 DEPENDENCY INSTALL COMMAND
Run this at project start:

```bash
npm install prisma @prisma/client next-auth @auth/prisma-adapter twilio nodemailer lucide-react framer-motion react-hot-toast @tanstack/react-query @tanstack/react-table recharts react-day-picker date-fns zod react-hook-form @hookform/resolvers @dnd-kit/core @dnd-kit/sortable
npm install -D @types/nodemailer prisma
```

---

## 🔑 THIRD-PARTY SERVICES NEEDED
Get these accounts set up before Phase D:

| Service | Purpose | Cost | Link |
|---|---|---|---|
| Twilio | SMS + WhatsApp notifications | ~$0.0079/SMS | twilio.com |
| CallMeBot | Free WhatsApp API (alternative) | Free | callmebot.com |
| Google Places API | Real-time reviews | Free up to 5000 req/month | console.cloud.google.com |
| Vercel | Hosting + deployment | Free tier works | vercel.com |
| Supabase / Railway | PostgreSQL database | Free tier works | supabase.com |
| Gmail SMTP | Email fallback | Free | Gmail app password |
