import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const bookings = await prisma.booking.findMany({
      where: {
        appointmentDate: { gte: thirtyDaysAgo },
        status: { in: ["confirmed", "completed"] }
      }
    });

    // 1. Revenue & Bookings per Day (last 30 days)
    // Grouping by date string
    const mapByDate: Record<string, { date: string; revenue: number; bookings: number }> = {};
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      mapByDate[ds] = { date: ds, revenue: 0, bookings: 0 };
    }

    // 2. Service Popularity
    const serviceCounts: Record<string, number> = {};

    // 3. Busy Hours String matches
    const timeCounts: Record<string, number> = {};

    bookings.forEach(b => {
      const dStr = new Date(b.appointmentDate).toISOString().split('T')[0];
      if (mapByDate[dStr]) {
        mapByDate[dStr].revenue += b.servicePrice;
        mapByDate[dStr].bookings += 1;
      }
      
      serviceCounts[b.serviceName] = (serviceCounts[b.serviceName] || 0) + 1;
      
      const timeCore = b.appointmentTime.split(":")[0] + " " + b.appointmentTime.split(" ")[1];
      timeCounts[timeCore] = (timeCounts[timeCore] || 0) + 1;
    });

    const performanceData = Object.values(mapByDate);
    const topServices = Object.keys(serviceCounts).map(name => ({ name, value: serviceCounts[name] })).sort((a, b) => b.value - a.value);
    const busyHours = Object.keys(timeCounts).map(time => ({ time, count: timeCounts[time] })).sort((a, b) => b.count - a.count);

    return NextResponse.json({ performanceData, topServices, busyHours });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
