import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { date, time, duration } = await req.json();

    if (!date || !time) {
      return NextResponse.json({ error: "Date and Time are required" }, { status: 400 });
    }

    const durationNum = parseInt(duration) || 30;

    const blockBooking = await prisma.booking.create({
      data: {
        customerName: "BLOCKED",
        customerPhone: "0000000000",
        serviceId: "blocked",
        serviceName: "Blocked Time",
        servicePrice: 0,
        appointmentDate: new Date(date),
        appointmentTime: time,
        status: "blocked",
        notes: `Blocked via schedule manager for ${durationNum} minutes`
      }
    });

    return NextResponse.json({ success: true, block: blockBooking });

  } catch (error) {
    console.error("Failed to block time:", error);
    return NextResponse.json({ error: "Failed to block time" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const blocks = await prisma.booking.findMany({
      where: { status: "blocked" },
      orderBy: { appointmentDate: "desc" }
    });
    return NextResponse.json({ blocks });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch blocked times" }, { status: 500 });
  }
}
