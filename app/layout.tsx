// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jbbarbershop.ca"),
  title: {
    default: "JB Barbershop Lethbridge | Men's Haircuts, Skin Fades & Beard Trims",
    template: "%s | JB Barbershop Lethbridge",
  },
  description:
    "Premium men's barbershop in Lethbridge, Alberta. Expert skin fades, beard trims, hot towel shaves & more. Open 7 days. Walk-ins welcome. Book online instantly.",
  keywords: [
    "JB Barbershop Lethbridge",
    "barbershop Lethbridge AB",
    "men's barber Lethbridge",
    "skin fade Lethbridge",
    "beard trim Lethbridge",
    "men's haircut Lethbridge",
    "best barber Lethbridge",
  ],
  authors: [{ name: "JB Barbershop", url: "https://jbbarbershop.ca" }],
  creator: "JB Barbershop",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://jbbarbershop.ca",
    siteName: "JB Barbershop",
    title: "JB Barbershop Lethbridge | Men's Haircuts, Skin Fades & Beard Trims",
    description:
      "Premium men's barbershop in Lethbridge, Alberta. Expert skin fades, beard trims & more. Open 7 days. Book online.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JB Barbershop — Premium Men's Grooming in Lethbridge, Alberta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JB Barbershop Lethbridge | Men's Haircuts & Fades",
    description: "Premium men's barbershop in Lethbridge, AB. Open 7 days. Walk-ins welcome.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-bg text-text-primary font-body antialiased min-h-screen flex flex-col">
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-gold focus:text-bg focus:rounded font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>

        <Footer />

        {/* Toast Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#242424",
              color: "#FFFFFF",
              border: "1px solid #333333",
              borderRadius: "8px",
              fontSize: "14px",
            },
            success: {
              iconTheme: {
                primary: "#C9A84C",
                secondary: "#1A1A1A",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#FFFFFF",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
