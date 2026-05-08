import { PrismaClient } from '../lib/generated/prisma'

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/jbbarbershop?schema=public",
    },
  },
})

const articles = [
  {
    title: "10 Best Men's Haircut Styles in Lethbridge for 2025",
    slug: "best-mens-haircut-styles-lethbridge-2025",
    metaDesc: "Discover the top 10 men's haircuts trending in Lethbridge, AB for 2025. From classic skin fades to modern textured crops, find your next look.",
    category: "Style Trends",
    coverImage: "/gallery-2.jpg",
    content: `
      <h2>10 Best Men's Haircut Styles in Lethbridge for 2025</h2>
      <p>Every year, Lethbridge men step up their grooming game. As we move into 2025, we're seeing a mix of classic staples and modern textures dominating the barbershop chairs. Here are the top 10 styles you should consider for your next visit.</p>
      
      <h3>1. The Skin Fade — Lethbridge's Most Popular Cut</h3>
      <p>Clean, sharp, and undeniably fresh. The <a href="/services">skin fade</a> remains the undisputed king of men's haircuts. By blending the hair right down to the skin at the base of the neck and sides, this cut offers a striking contrast with any length on top.</p>
      
      <h3>2. The Classic Regular Cut — Timeless and Sharp</h3>
      <p>Not everyone wants a fade. The regular scissor-cut or conservative clipper cut offers a professional, timeless aesthetic that looks great in the office and the outdoors.</p>
      
      <h3>3. The Textured Crop — Modern and Low-Maintenance</h3>
      <p>Particularly popular among younger guys in the city, the textured crop pairs a fade on the sides with choppy, texturized length on top that's incredibly easy to style with a bit of matte clay.</p>
      
      <h3>Where to Get the Best Haircut in Lethbridge</h3>
      <p>If you're ready to try one of these styles, the team at JB Barbershop Lethbridge is here to craft it perfectly. Our barbers stay updated on global trends while delivering classic precision.</p>
    `
  },
  {
    title: "Skin Fade vs Taper Fade: A Lethbridge Barber Breaks It Down",
    slug: "skin-fade-vs-taper-fade",
    metaDesc: "Not sure what to ask your barber? We break down the differences between a skin fade and a taper fade so you get the perfect haircut every time.",
    category: "Grooming Guide",
    coverImage: "/gallery-5.jpg",
    content: `
      <h2>Skin Fade vs Taper Fade: Which One Is Right for You?</h2>
      <p>It's the most common question we get in the shop: "What's the difference between a taper and a fade?" Understanding barber terminology can be confusing, but nailing it is the key to getting exactly what you want.</p>
      
      <h3>What Is a Skin Fade?</h3>
      <p>A <a href="/services">skin fade</a> (or bald fade) is a complete blending of the hair down to bare skin on the sides and back. The transition from skin to hair happens seamlessly, creating a high-contrast, ultra-clean look.</p>
      
      <h3>What Is a Taper Fade?</h3>
      <p>A taper specifically refers to fading the hair only at the temples (sideburns) and the neckline. The hair behind the ear is left longer. It's more conservative than a full fade but still extremely sharp.</p>
      
      <h3>Which Is Better for Your Face Shape?</h3>
      <p>If you have a rounder face, a high skin fade can help elongate your facial structure. If you have an oval face, both work flawlessly.</p>
    `
  },
  {
    title: "How to Maintain Your Skin Fade Between Barber Visits",
    slug: "how-to-maintain-skin-fade",
    metaDesc: "Keep your skin fade looking fresh for weeks. Learn professional tips from Lethbridge barbers on maintaining your fade between haircuts.",
    category: "Grooming Guide",
    coverImage: "/gallery-1.jpg",
    content: `
      <h2>Keep It Fresh</h2>
      <p>A fresh skin fade from JB Barbershop looks incredible on day one. But by day ten, you might notice the lines softening. While you can't stop hair from growing, you can extend the life of your cut.</p>
      <p>1. Keep the top styled neatly. If the top looks sharp, people notice the sides less.<br/>
         2. Wash your hair correctly with quality shampoo.<br/>
         3. Keep your neck shaved clean at home to maintain a crisp baseline.</p>
    `
  },
  {
    title: "Why a Hot Towel Shave Is Worth It — Lethbridge Barbers Explain",
    slug: "hot-towel-shave-benefits-lethbridge",
    metaDesc: "Discover the amazing skin benefits of a traditional hot towel shave. Why every man in Lethbridge should experience this classic barbershop service.",
    category: "Grooming Guide",
    coverImage: "/gallery-4.jpg",
    content: `
      <h2>The Ultimate Grooming Experience</h2>
      <p>If you've never had a <a href="/services">hot towel shave</a>, you are missing out on one of the greatest luxuries a man can experience. It's more than just a shave—it's a skin treatment.</p>
      <p>The steam from the hot towel opens up the pores and softens the hair follicle. This allows the straight razor to glide effortlessly, providing the closest shave possible without razor burn or irritation.</p>
    `
  },
  {
    title: "The Best Barbershop in Lethbridge: What to Look for in 2025",
    slug: "best-barbershop-lethbridge-2025",
    metaDesc: "Looking for a new barber in Lethbridge? Here are the 5 things you need to look out for to ensure you're getting a premium quality haircut.",
    category: "News",
    coverImage: "/gallery-3.jpg",
    content: `
      <h2>Finding Your Go-To Spot</h2>
      <p>Finding a barber you trust is like finding a good mechanic. In Lethbridge, you have options, but premium quality isn't always guaranteed.</p>
      <p>Look for barbers who take their time—a good fade shouldn't be rushed in 15 minutes. Look for cleanliness. Look for an easy <a href="/book">online booking system</a> that respects your time.</p>
      <p>At JB Barbershop, we built our entire business model around these specific pillars of quality.</p>
    `
  },
  {
    title: "The Complete Men's Beard Grooming Guide for 2025",
    slug: "mens-beard-grooming-guide-2025",
    metaDesc: "Don't let your beard look unruly. Follow our 2025 beard grooming guide from professional Lethbridge barbers to keep it sharp and soft.",
    category: "Grooming Guide",
    coverImage: "/gallery-7.jpg",
    content: `
      <h2>Tame the Mane</h2>
      <p>A great beard isn't just grown; it's sculpted and maintained. Whether you're sporting a short corporate beard or a massive lumberjack mane, care is essential.</p>
      <h3>Beard Oil is Non-Negotiable</h3>
      <p>Beard oil isn't actually for the hair—it's for the skin underneath. It prevents beard dandruff (beardruff) and itchiness.</p>
      <h3>Get Professional Line-Ups</h3>
      <p>While you can trim stray hairs at home, getting a professional <a href="/services">beard trim</a> and straight-razor line up every few weeks ensures the shape flatters your jawline perfectly.</p>
    `
  }
];

async function main() {
  console.log("Seeding blog posts...");
  for (const article of articles) {
    const exists = await prisma.blogPost.findUnique({ where: { slug: article.slug } });
    if (!exists) {
      await prisma.blogPost.create({
        data: {
          ...article,
          isPublished: true,
          publishedAt: new Date()
        }
      });
      console.log(`Created: ${article.title}`);
    } else {
      console.log(`Skipped (already exists): ${article.title}`);
    }
  }
  console.log("Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
