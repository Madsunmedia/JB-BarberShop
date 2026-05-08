# SEO_STRATEGY.md — JB Barbershop Lethbridge
## On-Page SEO Keyword Clustering & Implementation Guide

---

## 🎯 STRATEGY OVERVIEW

Market: Lethbridge, AB — ~100,000 population, low digital competition
Opportunity: Most Lethbridge barbers have weak/no websites. JB Barbershop can dominate local search in 90 days.
Approach: Topic cluster model — one pillar page per cluster, supported by blog content.

---

## 📍 PAGE-BY-PAGE SEO IMPLEMENTATION

### PAGE 1: Homepage (/)

**Primary Keyword:** barbershop Lethbridge AB
**Secondary Keywords:** men's barber Lethbridge, best barber Lethbridge, JB Barbershop

```html
<title>JB Barbershop Lethbridge | Men's Haircuts, Skin Fades & Beard Trims</title>
<meta name="description" content="Lethbridge's premium men's barbershop. Expert skin fades, beard trims, hot towel shaves & facials. Open 7 days, 9AM–8PM. Walk-ins welcome. Book online instantly at 403-929-7321.">
<link rel="canonical" href="https://jbbarbershop.ca/" />
```

**H1:** Lethbridge's Premium Men's Barbershop
**H2s:** Our Services | What Our Clients Say | Find Us in Lethbridge | Book Your Appointment Today
**Schema:** LocalBusiness + BarberShop JSON-LD

**JSON-LD Schema:**
```json
{
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "name": "JB Barbershop",
  "image": "https://jbbarbershop.ca/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "410 13 Street North, Senator Buchanan",
    "addressLocality": "Lethbridge",
    "addressRegion": "AB",
    "postalCode": "T1H 2S2",
    "addressCountry": "CA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 49.7026,
    "longitude": -112.8408
  },
  "url": "https://jbbarbershop.ca",
  "telephone": "+14039297321",
  "email": "ijbbarbershop@gmail.com",
  "openingHoursSpecification": [
    {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "09:00", "closes": "20:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "09:00", "closes": "19:00"}
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "19",
    "bestRating": "5"
  },
  "priceRange": "$$",
  "servesCuisine": "Men's Grooming",
  "hasMap": "https://www.google.com/maps/search/?api=1&query=410+13+Street+North,+Lethbridge,+Alberta"
}
```

---

### PAGE 2: Services (/services)

**Primary Keyword:** men's haircut Lethbridge
**Secondary Keywords:** skin fade Lethbridge, beard trim Lethbridge, hot towel shave Lethbridge AB

```html
<title>Men's Barbershop Services in Lethbridge | Haircuts, Fades & Beards | JB Barbershop</title>
<meta name="description" content="Full menu of men's grooming services in Lethbridge, AB. Skin fades from $30, beard trims from $15, hot towel shaves $25, kids cuts $20. Expert barbers, great prices.">
```

**H1:** Men's Grooming Services in Lethbridge, Alberta
**H2s:** Haircuts & Fades | Beard & Shave Services | Specialty Treatments | Kids & Seniors

**Per-service Schema (repeat for each):**
```json
{
  "@type": "Service",
  "name": "Men's Skin Fade",
  "description": "Precision skin fade haircut by expert barbers in Lethbridge",
  "offers": {
    "@type": "Offer",
    "price": "30",
    "priceCurrency": "CAD"
  },
  "provider": { "@type": "BarberShop", "name": "JB Barbershop" }
}
```

---

### PAGE 3: Booking (/book)

**Primary Keyword:** book barber Lethbridge
**Secondary Keywords:** online barber appointment Lethbridge, hair appointment Lethbridge

```html
<title>Book a Haircut in Lethbridge | Online Appointment | JB Barbershop</title>
<meta name="description" content="Book your men's haircut, skin fade or beard trim at JB Barbershop Lethbridge in 60 seconds. Choose service, pick a time, done. Walk-ins also welcome.">
```

**H1:** Book Your Appointment at JB Barbershop
**No H2s needed — keep this page clean and conversion-focused**

---

### PAGE 4: About (/about)

**Primary Keyword:** JB Barbershop Lethbridge
**Secondary Keywords:** Jeet barber Lethbridge, men's grooming Lethbridge Alberta

```html
<title>About JB Barbershop | Lethbridge's Expert Barbers | Meet Jeet</title>
<meta name="description" content="Meet Jeet and the JB Barbershop team — Lethbridge's most trusted men's grooming experts. Precision fades, expert beards, and a welcoming atmosphere since day one.">
```

---

### PAGE 5: Reviews (/reviews)

**Primary Keyword:** JB Barbershop reviews Lethbridge

```html
<title>Customer Reviews | 5-Star Barbershop in Lethbridge | JB Barbershop</title>
<meta name="description" content="See what Lethbridge clients say about JB Barbershop. Consistently 5-star rated for precision fades, friendly service, and affordable prices. Read reviews or leave your own.">
```

**Schema:** Review + AggregateRating

---

### PAGE 6: Contact (/contact)

**Primary Keyword:** contact barber Lethbridge
**Secondary Keywords:** JB Barbershop address Lethbridge, barber shop 13 Street Lethbridge

```html
<title>Contact JB Barbershop | 410 13 St N, Lethbridge AB | +1 403 929 7321</title>
<meta name="description" content="Visit JB Barbershop at 410 13 Street North, Lethbridge, Alberta. Open 7 days a week. Call 403-929-7321 or book online. Walk-ins always welcome.">
```

---

## 📝 BLOG CONTENT PLAN

### Article 1 (Target: men's haircut styles Lethbridge 2025)
**Title:** "10 Best Men's Haircut Styles in Lethbridge for 2025"
**Slug:** /blog/best-mens-haircut-styles-lethbridge-2025
**Word count:** 1,000 words
**Internal links:** → /services (Skin Fade), → /book
**Structure:**
- H1: 10 Best Men's Haircut Styles in Lethbridge for 2025
- H2: 1. The Skin Fade — Lethbridge's Most Popular Cut
- H2: 2. The Classic Regular Cut — Timeless and Sharp
- H2: 3. The Textured Crop — Modern and Low-Maintenance
- H2: 4. The Undercut — Bold and Versatile
- H2: 5–10 (continue list)
- H2: Where to Get the Best Haircut in Lethbridge
- CTA: Book your 2025 look at JB Barbershop →

### Article 2 (Target: skin fade vs taper fade)
**Title:** "Skin Fade vs Taper Fade: A Lethbridge Barber Breaks It Down"
**Slug:** /blog/skin-fade-vs-taper-fade
**Word count:** 900 words
**Internal links:** → /services (Skin Fade, Regular Cut)
**Structure:**
- H1: Skin Fade vs Taper Fade: Which One Is Right for You?
- H2: What Is a Skin Fade?
- H2: What Is a Taper Fade?
- H2: Key Differences: Side by Side
- H2: Which Is Better for Your Face Shape?
- H2: How to Ask Your Barber for the Right Fade
- H2: Get Your Fade Right in Lethbridge
- CTA: Book a skin fade at JB Barbershop →

### Article 3 (Target: how to maintain skin fade)
**Title:** "How to Maintain Your Skin Fade Between Barber Visits"
**Slug:** /blog/how-to-maintain-skin-fade
**Word count:** 800 words
**Internal links:** → /book (book a touch-up)

### Article 4 (Target: hot towel shave benefits Lethbridge)
**Title:** "Why a Hot Towel Shave Is Worth It — Lethbridge Barbers Explain"
**Slug:** /blog/hot-towel-shave-benefits-lethbridge
**Word count:** 850 words
**Internal links:** → /services (Hot Towel Shave)

### Article 5 (Target: best barbershop Lethbridge)
**Title:** "The Best Barbershop in Lethbridge: What to Look for in 2025"
**Slug:** /blog/best-barbershop-lethbridge-2025
**Word count:** 1,000 words
**Note:** Subtly position JB Barbershop as the answer throughout

### Article 6 (Target: men's beard grooming guide 2025)
**Title:** "The Complete Men's Beard Grooming Guide for 2025"
**Slug:** /blog/mens-beard-grooming-guide-2025
**Word count:** 1,200 words
**Internal links:** → /services (Beard Trim, Beard Line Up, Hot Towel Shave)

---

## ⚙️ TECHNICAL SEO CHECKLIST

```
✅ sitemap.xml — dynamic, includes all pages + published blog posts
✅ robots.txt — allow all except /admin
✅ Canonical URLs — on every page
✅ Open Graph tags — on every page
✅ Twitter Card tags — on every page
✅ JSON-LD schemas — LocalBusiness + BarberShop on homepage
✅ Service schema — on /services for each service
✅ BreadcrumbList — on all inner pages
✅ AggregateRating — 5.0 rating, 19 reviews
✅ Mobile-first responsive design
✅ Core Web Vitals — LCP < 2.5s, CLS < 0.1, FID < 100ms
✅ Image alt tags — all include location keywords
✅ Next.js Image component — all images optimized
✅ Google Maps embed — on homepage + contact page
✅ Click-to-call phone links — <a href="tel:+14039297321">
✅ NAP consistency — same Name/Address/Phone everywhere
✅ Internal linking — every service links to /book
✅ Google Business Profile — verify, optimize, add all services
```

---

## 🔗 INTERNAL LINK MAP

```
Homepage (/)
├── → /services (Services Preview section)
├── → /book (Hero CTA + Quick Booking Banner)
├── → /reviews (Reviews section)
├── → /gallery (Gallery Preview)
└── → /contact (Location section)

/services
├── → /book?service=[each service id] (each service card)
└── → /about (About teaser)

/book
└── → /services (if they want to browse first)

/blog/[any article]
├── → /services (relevant service mentioned)
├── → /book (end-of-article CTA)
└── → other related blog posts

/about
└── → /book (team section CTA)

Footer (all pages)
└── → /, /services, /gallery, /about, /reviews, /contact, /book, /blog
```

---

## 📊 90-DAY SEO MILESTONES

**Month 1:** Technical SEO complete, GBP optimized, 2 blog posts published
→ Goal: Site indexed, GBP appearing in Maps for brand searches

**Month 2:** All 6 blog posts published, reviews growing via SMS request campaigns
→ Goal: Top 3 in Lethbridge for "skin fade Lethbridge", "men's haircut Lethbridge"

**Month 3:** Internal linking fully in place, Core Web Vitals green, 25+ Google reviews
→ Goal: #1 for "JB Barbershop Lethbridge", Top 5 for "barber shop Lethbridge AB"
