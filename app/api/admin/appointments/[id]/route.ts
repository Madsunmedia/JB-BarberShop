import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { sendWhatsApp } from "@/lib/whatsapp";
import { sendSMS, formatCustomerSMS } from "@/lib/sms";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;

  try {
    const { status } = await req.json();

    const booking = await prisma.booking.update({
      where: { id },
      data: { status }
    });

    // If cancelled, send a notification
    if (status === "cancelled") {
      const cancelMessage = `Your appointment for ${booking.serviceName} on ${new Date(booking.appointmentDate).toISOString().split('T')[0]} at ${booking.appointmentTime} has been cancelled. Reach out to reschedule!`;
      await sendSMS(booking.customerPhone, cancelMessage);
    }

    return NextResponse.json({ success: true, booking });
  } catch (error) {
    console.error("[Admin Appointments PATCH] Error:", error);
    return NextResponse.json({ error: "Failed to update appointment status" }, { status: 500 });
  }
}
