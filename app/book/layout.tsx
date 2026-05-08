import { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Haircut in Lethbridge | Online Appointment | JB Barbershop",
  description: "Book your men's haircut, skin fade or beard trim at JB Barbershop Lethbridge in 60 seconds. Choose service, pick a time, done. Walk-ins also welcome.",
  alternates: {
    canonical: `${BUSINESS.website}/book`,
  },
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
