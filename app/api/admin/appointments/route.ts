import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const statusFilter = searchParams.get("status");

  try {
    const whereClause: any = {};
    if (statusFilter && statusFilter !== "all") {
      whereClause.status = statusFilter;
    }

    const appointments = await prisma.booking.findMany({
      where: whereClause,
      orderBy: [
        { appointmentDate: "desc" },
        { appointmentTime: "desc" }
      ]
    });

    return NextResponse.json({ appointments });
  } catch (error) {
    console.error("[Admin Appointments GET] Error:", error);
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 });
  }
}

// POST for creating a manual Walk-in
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { customerName, customerPhone, serviceName, servicePrice, appointmentDate, appointmentTime } = body;

    const booking = await prisma.booking.create({
      data: {
        customerName,
        customerPhone,
        serviceId: "walk-in", // custom logic for manual
        serviceName,
        servicePrice: parseFloat(servicePrice),
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        status: "confirmed",
        notes: "Walk-in created by Admin"
      }
    });

    // Optionally Upsert Client History here if desired
    
    return NextResponse.json({ success: true, booking });
  } catch (error) {
    console.error("[Admin Appointments POST] Error:", error);
    return NextResponse.json({ error: "Failed to create manual appointment" }, { status: 500 });
  }
}
