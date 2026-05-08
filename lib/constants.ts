// lib/constants.ts
// Single source of truth for all JB Barbershop business data
// Source: CONTENT.md

export const BUSINESS = {
  name: "JB Barbershop",
  tagline: "Premium Grooming for Men",
  headBarber: "Jeet",
  phone: "+1 403 929 7321",
  phoneFormatted: "403-929-7321",
  phoneTel: "+14039297321",
  email: "ijbbarbershop@gmail.com",
  website: "https://jbbarbershop.ca",
  address: {
    street: "410 13 Street North",
    area: "Senator Buchanan",
    city: "Lethbridge",
    province: "Alberta",
    postal: "T1H 2S2",
    country: "Canada",
    full: "410 13 Street North, Senator Buchanan, Lethbridge, Alberta T1H 2S2",
    short: "410 13 St N, Lethbridge, AB",
  },
  googleMaps: "https://www.google.com/maps/search/?api=1&query=410+13+Street+North,+Senator+Buchanan,+Lethbridge,+Alberta,+T1H+2S2",
  setmoreBooking: "https://jbbarbershopdsoo.setmore.com/book",
  instagram: "@jbbarbershoplethbridge",
} as const;

export const HOURS = [
  { day: "Monday",    open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Tuesday",   open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Wednesday", open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Thursday",  open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Friday",    open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Saturday",  open: "9:00 AM", close: "8:00 PM", isOpen: true },
  { day: "Sunday",    open: "9:00 AM", close: "7:00 PM", isOpen: true },
] as const;

export const HOURS_SUMMARY = "Mon–Sat: 9am–8pm | Sun: 9am–7pm";

export const SERVICES = [
  {
    id: "mens-skin-fade-beard",
    name: "Men's Skin Fade + Beard",
    duration: 45,
    price: 45,
    category: "Haircuts",
    description: "The ultimate grooming package combining a precision skin fade with full beard sculpting. Leave looking sharp from head to jaw.",
  },
  {
    id: "mens-skin-fade",
    name: "Men's Skin Fade",
    duration: 30,
    price: 30,
    category: "Haircuts",
    description: "A flawless skin fade crafted with razor-sharp precision — our signature service that turns heads everywhere you go.",
  },
  {
    id: "mens-regular-cut",
    name: "Men's Regular Cut",
    duration: 30,
    price: 25,
    category: "Haircuts",
    description: "A classic men's cut delivered with expert technique and attention to detail. Clean, sharp, and effortlessly styled.",
  },
  {
    id: "mens-regular-haircut-beard",
    name: "Men's Regular Haircut + Beard",
    duration: 45,
    price: 40,
    category: "Haircuts",
    description: "A full grooming session combining a classic haircut with expert beard shaping. Look polished from every angle.",
  },
  {
    id: "kids-regular-cut",
    name: "Kids Regular Cut (12 & under)",
    duration: 20,
    price: 20,
    category: "Kids & Seniors",
    description: "A gentle, patient haircut experience for kids 12 and under. We make every child's visit fun and comfortable.",
  },
  {
    id: "kids-skin-fade",
    name: "Kids Skin Fade (12 & under)",
    duration: 30,
    price: 25,
    category: "Kids & Seniors",
    description: "Bring the trendy skin fade look to young clients 12 and under. Fresh, fun, and perfectly executed every time.",
  },
  {
    id: "seniors-cut",
    name: "Senior's Cut (65 & over)",
    duration: 25,
    price: 20,
    category: "Kids & Seniors",
    description: "A respectful, quality haircut for clients 65 and over. Comfortable service at an affordable senior-friendly price.",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    duration: 15,
    price: 25,
    category: "Beard & Shave",
    description: "A traditional barbershop experience with a warm towel prep, luxurious lather, and a flawlessly close shave. Pure relaxation.",
  },
  {
    id: "beard-line-up",
    name: "Beard Line Up",
    duration: 15,
    price: 15,
    category: "Beard & Shave",
    description: "Sharp, defined beard lines that frame your face perfectly. Quick, precise, and instantly elevates your look.",
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    duration: 25,
    price: 20,
    category: "Beard & Shave",
    description: "Expertly shaped and neatly trimmed beard grooming that keeps your facial hair looking its absolute best.",
  },
  {
    id: "facials",
    name: "Facials",
    duration: 30,
    price: 50,
    category: "Specialty",
    description: "A rejuvenating facial treatment designed for men — deep cleansing, exfoliation, and skin nourishment all in one session.",
  },
  {
    id: "ear-nose-wax",
    name: "Ear & Nose Wax",
    duration: 15,
    price: 5,
    category: "Specialty",
    description: "Quick and effective ear and nose wax removal. A small detail that makes a big difference in your overall grooming.",
  },
] as const;

export type Service = typeof SERVICES[number];

export const REVIEWS = [
  {
    id: 1,
    name: "Ayush",
    rating: 5,
    text: "The guys are really good at their work as well as in communication. Very friendly and affordable prices!!",
    date: "2024-12-01",
    source: "Setmore",
  },
  {
    id: 2,
    name: "Robert Gilbertson",
    rating: 5,
    text: "Took his time when asking me what I wanted and it turned out great.",
    date: "2024-11-20",
    source: "Setmore",
  },
  {
    id: 3,
    name: "Broyce LH",
    rating: 5,
    text: "I was very impressed and happy with my haircut. Very friendly service and I'm completely satisfied with my new haircut. I recommend them for their work and prices.",
    date: "2024-11-15",
    source: "Setmore",
  },
  {
    id: 4,
    name: "Kamaldeep Singh",
    rating: 5,
    text: "They are best in Lethbridge so far whatever I have seen. Too good!",
    date: "2024-11-10",
    source: "Setmore",
  },
  {
    id: 5,
    name: "Dilpreet Singh",
    rating: 5,
    text: "I've been to a lot of barbers, but this place is very good for me. The shop itself has a great vibe — clean, welcoming, and professional. Clean lines, smooth fades, and a perfect finish every time.",
    date: "2024-11-05",
    source: "Setmore",
  },
  {
    id: 6,
    name: "Shelley Boreen",
    rating: 5,
    text: "Absolutely masterful barbers. The attention to even the smallest of details is amazing. Jeet is beyond amazing in his skill level — skin fades like you've never seen before.",
    date: "2024-10-28",
    source: "Setmore",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery",  href: "/gallery" },
  { label: "Reviews",  href: "/reviews" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
] as const;

export const TRUST_SIGNALS = [
  { icon: "⭐", text: "5.0 Rated on Google" },
  { icon: "✂️", text: "1000+ Happy Clients" },
  { icon: "📍", text: "Lethbridge, Alberta" },
  { icon: "⏰", text: "Open 7 Days a Week" },
] as const;

export const SERVICE_CATEGORIES = [
  "Haircuts",
  "Beard & Shave",
  "Specialty",
  "Kids & Seniors",
] as const;
