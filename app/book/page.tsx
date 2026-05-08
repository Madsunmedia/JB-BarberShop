import React, { Suspense } from "react";
import prisma from "@/lib/prisma";
import BookingWizard from "@/components/booking/BookingWizard";
import { Scissors } from "lucide-react";


export const dynamic = 'force-dynamic';

export default async function BookingPage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <Suspense fallback={
      <section className="section-padding bg-bg min-h-[60vh] flex items-center justify-center">
        <div className="text-center text-gold">
          <Scissors className="w-10 h-10 mx-auto animate-spin mb-4" />
          <p>Loading booking...</p>
        </div>
      </section>
    }>
      <BookingWizard dbServices={services} />
    </Suspense>
  );
}
