# JB BARBERSHOP — MASTER PROMPT
## For Antigravity IDE (Claude Opus 4.6) — Plain English Prompt Per Phase

---

## 🧠 PROJECT CONTEXT (Read This First Every Session)

You are building a **complete premium website + admin system** for **JB Barbershop**, a men's grooming salon located at 410 13 Street North, Senator Buchanan, Lethbridge, Alberta T1H 2S2, Canada. Phone: +1 403 929 7321. Email: ijbbarbershop@gmail.com. The head barber is **Jeet**.

This is a **Next.js 14 App Router project** (TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL). The goal is a world-class website that:
- Ranks #1 in Lethbridge for men's grooming searches
- Converts visitors into booked appointments in the fewest possible steps
- Sends instant WhatsApp notifications to the owner on every booking
- Gives the owner a powerful admin dashboard to run and grow the business

The brand identity is: **Dark charcoal background (#1A1A1A), Gold accent (#C9A84C), White text. Font: Playfair Display for headings, Inter for body. Masculine, premium, trustworthy.**

**IMPORTANT RULE:** Every phase builds on the previous. Never break what was already built. Always check existing files before writing new ones.

---

## PHASE A — FOUNDATION, BRANDING & PROJECT SETUP

**Your job in this phase:**

Set up the complete Next.js 14 project with TypeScript and Tailwind CSS. Create the global design system using the brand colors: dark charcoal (#1A1A1A) for backgrounds, gold (#C9A84C) for all accents and CTAs, and white (#FFFFFF) for text. Install and configure Prisma with a PostgreSQL database. Set up the folder structure for pages, components, API routes, and utilities. Create a global layout file with the navigation bar and footer that will be shared across all pages. The navigation must include links to: Home, Services, Gallery, Reviews, About, and a gold "Book Now" button that stands out. The footer must include the business address, phone number, email, hours of operation, and a Google Maps embed. Also set up the environment variable file with placeholders for all the API keys that will be needed: database URL, WhatsApp API (Twilio or CallMeBot), Google Places API, SMS API (Twilio), and NextAuth secret. Create a reusable Button component, a Section wrapper component, and a ServiceCard component. Make the site mobile-first and fully responsive.

**Hours to hardcode:**
Monday to Saturday: 9 AM – 8 PM
Sunday: 9 AM – 7 PM

**After this phase the agent must confirm:** Global layout renders, Tailwind design tokens work, Prisma connects to DB, and the nav + footer appear on all pages.

---

## PHASE B — HOMEPAGE (High-Converting, SEO-Optimized)

**Your job in this phase:**

Build the homepage at the root route. It must have exactly these sections in order:

**Section 1 — Hero:** Full-screen dark background with a bold headline: "Lethbridge's Premium Men's Barbershop" and subheadline: "Sharp Cuts. Clean Fades. Expert Barbers. Walk-ins Welcome." Include a large gold "Book Your Appointment" CTA button and a smaller "View Services" secondary button. Add a subtle background image overlay of the barbershop. The hero must load in under 1 second and be perfectly readable on mobile.

**Section 2 — Trust Bar:** A horizontal strip showing: ⭐ 5.0 Rated on Google | ✂️ 1000+ Happy Clients | 📍 Lethbridge, Alberta | ⏰ Open 7 Days a Week

**Section 3 — Services Preview:** Show 6 most popular services as cards. Each card shows the service image, name, duration, price, and a "Book Now" button. Services to show: Men's Skin Fade + Beard ($45), Men's Skin Fade ($30), Men's Regular Cut ($25), Hot Towel Shave ($25), Beard Trim ($20), Facials ($50). Each "Book Now" button must link to the booking page with that specific service pre-selected.

**Section 4 — Why Choose JB Barbershop:** Three columns with icons. Column 1: "Master Barbers" — Jeet and team bring years of expertise in precision fades and grooming. Column 2: "Walk-ins Welcome" — No stress, just show up or book ahead. Open 7 days a week. Column 3: "Affordable Prices" — Premium quality grooming at prices that don't break the bank.

**Section 5 — Google Reviews Carousel:** A sliding carousel of real 5-star reviews pulled from Google Places API in real time. Show star rating, reviewer name, review text, and date. Auto-rotate every 4 seconds. Include a "Leave a Review" button linking to the Google Business review page. If API fails, fall back to the 6 hardcoded reviews from the CONTENT.md file.

**Section 6 — Quick Booking CTA Banner:** Dark gold banner that says "Ready for a Fresh Look?" with a large "Book in 60 Seconds →" button.

**Section 7 — Gallery Preview:** A 3x2 grid showing 6 gallery photos with a "View Full Gallery" link below.

**Section 8 — Location & Hours:** Split layout. Left side has the Google Maps embed. Right side lists hours, address, phone, and email.

**SEO for this page:** Title tag: "JB Barbershop Lethbridge | Men's Haircuts, Skin Fades & Beard Trims". Meta description: "Premium men's barbershop in Lethbridge, Alberta. Expert skin fades, beard trims, hot towel shaves & more. Open 7 days. Walk-ins welcome. Book online instantly." Add LocalBusiness and BarberShop JSON-LD schema markup with all real business details.

---

## PHASE C — SERVICES PAGE & ALL INNER PAGES

**Your job in this phase:**

Build the full Services page and all supporting inner pages.

**Services Page:** Show all 12 services in a clean grid. Each service gets its own card with: image, name, description (write a compelling 2-sentence description for each), duration badge, price badge, and a "Book This Service" button. Group services into categories: Haircuts, Beard & Shave, Specialty Treatments, Kids & Seniors. Add a sticky sidebar or top filter bar to jump between categories. SEO title: "Men's Barbershop Services in Lethbridge | JB Barbershop". Each service must have its own anchor link for deep linking from booking.

**Full Services list with prices:**
1. Men's Skin Fade + Beard — 45 mins — $45
2. Men's Skin Fade — 30 mins — $30
3. Men's Regular Cut — 30 mins — $25
4. Men's Regular Haircut + Beard — 45 mins — $40
5. Kids Regular Cut (12 & under) — 20 mins — $20
6. Kids Skin Fade (12 & under) — 30 mins — $25
7. Hot Towel Shave — 15 mins — $25
8. Beard Line Up — 15 mins — $15
9. Beard Trim — 25 mins — $20
10. Facials — 30 mins — $50
11. Ear & Nose Wax — 15 mins — $5
12. Senior's Cut (65 & over) — 25 mins — $20

**Gallery Page:** Masonry grid layout, all real images from Setmore loaded as Next.js Image components. Add a "Submit Your Look" section encouraging clients to tag @jbbarbershoplethbridge on Instagram.

**About Page:** Tell Jeet's story. Headline: "Meet Jeet — The Barber Behind the Chair." Write a 3-paragraph story about passion for grooming, precision craftsmanship, and building a community in Lethbridge. Include team section. Add a "Our Promise" section with 3 brand values.

**Reviews Page:** Full paginated reviews page showing all Google reviews. 5-star filter. Sort by most recent. Include a "Leave Us a Review" CTA card at the top.

**Contact Page:** Contact form (name, phone, email, message), business hours, embedded Google Map, phone click-to-call button, email mailto link, and WhatsApp chat button.

**SEO:** Each page must have unique title, meta description, and canonical URL.

---

## PHASE D — 1-CLICK BOOKING SYSTEM + WHATSAPP NOTIFICATIONS

**Your job in this phase:**

Build the entire booking system. The goal is: a customer should be able to book in the absolute minimum number of steps — ideally 3 screens maximum.

**Booking Flow (3 Steps Only):**

Step 1 — Choose Service: Grid of service cards. If user came from a specific service page, it auto-selects. Shows service name, duration, price. User taps to select. Also show an "Add-on" option (e.g., add Ear & Nose Wax for $5).

Step 2 — Choose Date & Time: Calendar showing available slots. Load availability from the database based on existing bookings and business hours. Show slots as clickable time buttons (e.g., 9:00 AM, 9:30 AM, 10:00 AM...). Slots should be 30-minute intervals. Grey out booked slots. Highlight today.

Step 3 — Your Details + Confirm: Three fields only: Full Name, Phone Number, Email (optional). A summary box showing: service selected, date, time, price. A large gold "Confirm Booking" button. Below it: "We'll send a confirmation to your phone."

**After booking confirmation:**
1. Save the booking to the database with status "confirmed".
2. Send an **instant WhatsApp message to the owner** (+1 403 929 7321) saying: "🔔 New Booking Alert! [Name] booked [Service] for [Date] at [Time]. Phone: [Phone]. Reply to confirm or reschedule."
3. Send an **SMS confirmation to the customer** saying: "Hi [Name]! Your appointment at JB Barbershop is confirmed for [Date] at [Time]. Address: 410 13 St N, Lethbridge. See you soon! ☎ 403-929-7321"
4. Show a beautiful "Booking Confirmed!" success screen with booking details, the address, and a "Add to Calendar" button (generates .ics file).

**WhatsApp Notification Setup:** Use Twilio's WhatsApp sandbox OR CallMeBot API (free, no Twilio account needed). The API call should be wrapped in a Next.js API route at /api/notify/whatsapp. If the primary method fails, fall back to email notification to ijbbarbershop@gmail.com.

**Booking Management in DB:** Each booking record stores: id, customerName, customerPhone, customerEmail, serviceId, serviceName, servicePrice, appointmentDate, appointmentTime, status (confirmed/cancelled/completed), createdAt, whatsappNotified (boolean).

**No-show protection:** If customer cancels less than 2 hours before appointment, send owner a WhatsApp alert about the cancellation.

**Booking page SEO title:** "Book a Haircut in Lethbridge | JB Barbershop — Online Booking"

---

## PHASE E — ADMIN DASHBOARD

**Your job in this phase:**

Build a complete admin panel accessible at /admin. It must be password-protected with NextAuth. The admin password is set via environment variable. The admin panel has a clean sidebar navigation and a dashboard overview.

**Sidebar Nav Items:**
- 📊 Dashboard Overview
- 📅 Appointments
- 👥 Clients (CRM)
- 💬 SMS Broadcast
- ⭐ Reviews Manager
- 🛠️ Services Manager
- ⏰ Schedule/Hours Manager
- 📢 Offers & Promotions
- 📈 Analytics
- ⚙️ Settings

**Dashboard Overview Page:**
Show today's appointments count, this week's revenue total, total clients in DB, and average rating. Show a timeline of today's appointments. Show a "Quick Actions" section with big buttons: Add Walk-in Booking, Send Broadcast SMS, View All Reviews.

**Appointments Page:**
Table of all upcoming appointments. Columns: Date, Time, Client Name, Phone, Service, Price, Status (badge: confirmed/completed/cancelled), Actions (Mark Complete, Cancel, WhatsApp Client). Add filters: by date, by status. Add a manual "Add Appointment" button for walk-ins. When "Cancel" is clicked, automatically send a WhatsApp/SMS to the client.

**Clients CRM Page:**
Table of all clients who have ever booked. Show: Name, Phone, Email, Total Visits, Last Visit Date, Favourite Service, Total Spent. Click on a client to see their full booking history. Add a "Send Message" button to WhatsApp or SMS a single client. Allow adding notes to a client profile (e.g., "prefers skin fade, allergic to certain products").

**SMS Broadcast Page:**
This is the most important growth tool. A simple form with:
- Message composer (max 160 characters, with character counter)
- Audience selector: All Clients / Clients who visited in last 30 days / Clients who haven't visited in 60+ days (win-back) / Manual phone number list
- Template library: pre-built templates for common messages like "🎉 OFFER: Get 20% off this weekend only! Book now: jbbarbershop.ca", "👋 We miss you! It's been a while. Book your next cut: jbbarbershop.ca", "📢 New service available: Hot Towel Facial — only $50. Book today!"
- Schedule option: Send now OR schedule for a specific date/time
- Preview screen showing how many recipients will receive the SMS
- Send button with confirmation modal
- Sent campaigns history table showing: date, message, recipients count, delivery rate

Use Twilio SMS API for sending. Each campaign is saved to DB.

**Reviews Manager Page:**
Pull all Google reviews via Google Places API. Show each review with: reviewer name, rating, date, text. Allow admin to "flag" a review or "respond" (opens Google My Business in new tab). Show average rating at top. Add a "Generate Review Request Link" button that creates a short URL to send to clients to request Google reviews. Show a list of clients who haven't left a review yet (based on bookings) with a one-click "Send Review Request SMS" button per client.

**Services Manager Page:**
A CRUD table of all services. Admin can: add a new service, edit name/price/duration/description, toggle a service active/inactive (inactive services don't appear in booking), reorder services by drag-and-drop. Changes reflect immediately on the public website.

**Schedule Manager Page:**
Visual weekly calendar showing open hours per day. Admin can: toggle a day off (holiday), set different hours for a specific day, block a time range (e.g., "Closed 2 PM–3 PM Tuesday for staff training"), see which slots are booked vs available.

**Offers & Promotions Page:**
Create time-limited promotional banners that appear on the public website homepage. Fields: Offer title, description, discount amount or percentage, valid until date, CTA button text. Toggle on/off. When active, a gold banner appears at the top of the public homepage.

**Analytics Page:**
Simple charts showing: bookings per week (line chart), revenue per week (bar chart), most booked services (pie chart), busiest hours of the day (heatmap), client retention rate (new vs returning). All data comes from the bookings database.

**Settings Page:**
- Update business hours
- Update business phone and WhatsApp notification number
- Update Google Places API key
- Update Twilio credentials
- Toggle booking confirmations on/off
- Set appointment buffer time (e.g., 15 min gap between appointments)
- Set max advance booking days (e.g., clients can only book up to 30 days ahead)

---

## PHASE F — ON-PAGE SEO + BLOG + TECHNICAL SEO

**Your job in this phase:**

Implement complete on-page SEO strategy across the entire site and build the blog system.

**Technical SEO checklist to implement:**
- Generate dynamic sitemap.xml at /sitemap.xml including all pages and blog posts
- Generate robots.txt at /robots.txt
- Add canonical URLs to every page
- Implement Open Graph and Twitter Card meta tags on every page with the JB Barbershop logo as default image
- Add LocalBusiness + BarberShop JSON-LD schema on homepage and contact page
- Add BreadcrumbList schema on inner pages
- Add Service schema on the services page for each service
- Add Review/AggregateRating schema using real reviews data
- Ensure all images have descriptive alt tags with location keywords
- Compress all images using Next.js Image component with proper sizing
- Implement lazy loading for below-fold content
- Add a Web Vitals monitor and ensure LCP < 2.5s, CLS < 0.1

**Keyword Clusters to target (implement on specific pages):**

CLUSTER 1 — Homepage (Brand + Location):
Primary: "JB Barbershop Lethbridge", "barbershop Lethbridge AB", "men's barber Lethbridge"
Secondary: "best barber Lethbridge", "barber shop near me Lethbridge", "premium men's grooming Lethbridge"

CLUSTER 2 — Services Page:
Primary: "men's haircut Lethbridge", "skin fade Lethbridge", "beard trim Lethbridge"
Secondary: "hot towel shave Lethbridge", "kids haircut Lethbridge", "senior haircut Lethbridge Alberta"

CLUSTER 3 — Booking Page:
Primary: "book barber Lethbridge", "online barber booking Lethbridge"
Secondary: "men's haircut appointment Lethbridge", "walk-in barber Lethbridge"

CLUSTER 4 — Blog (Long-tail SEO):
Articles to create with proper H1/H2/H3 structure, 800–1200 words each:
1. "Best Men's Haircut Styles in Lethbridge for 2025" — target: men's haircut styles Lethbridge 2025
2. "Skin Fade vs Taper Fade: Which One Is Right for You?" — target: skin fade vs taper fade
3. "How to Maintain a Skin Fade Between Barber Visits" — target: how to maintain skin fade
4. "Why Hot Towel Shaves Are Worth It — A Lethbridge Barber Explains" — target: hot towel shave benefits
5. "The Best Barbershop in Lethbridge: What to Look For" — target: best barbershop Lethbridge
6. "Men's Beard Grooming Guide 2025: From Stubble to Full Beard" — target: men's beard grooming guide

**Blog system:** Build a CMS-lite blog where the admin can create, edit, and publish articles from the admin panel. Each article gets: title, slug, meta description, cover image, body (rich text editor — use a simple markdown editor), category, published date, and author. Articles render with proper semantic HTML (h1, h2, h3, p tags), include a "Book Your Appointment" CTA after every article, and link to relevant service pages internally.

**Internal linking strategy to implement:**
- Homepage → Services, Booking, Reviews pages
- Each service card → corresponding anchor on Services page
- Services page → Booking page with service pre-selected
- Blog articles → relevant service pages
- Footer → all main pages

---

## GENERAL RULES FOR ALL PHASES

1. **Never hardcode secrets.** All API keys go in .env.local.
2. **Always handle errors gracefully.** If Google Reviews API fails, show hardcoded reviews. If WhatsApp API fails, fall back to email.
3. **Mobile first.** Test every component at 375px width first.
4. **Performance matters.** Use Next.js Image for all images. Use dynamic imports for heavy components.
5. **The booking flow is sacred.** Never add unnecessary steps to the booking process.
6. **Admin panel is private.** Every /admin route must redirect to login if not authenticated.
7. **Real data only.** Always use the real business data from CONTENT.md — never make up phone numbers, addresses, or prices.
8. **Keep code clean.** Each component in its own file. Each API route does one thing.
