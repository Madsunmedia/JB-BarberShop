// /api/booking/create — saves booking, sends WhatsApp to owner, SMS to customer
import { NextResponse } from "next/server";
import { sendWhatsApp } from "@/lib/whatsapp";
import { sendSMS, formatCustomerSMS } from "@/lib/sms";
import { sendBookingConfirmationEmail } from "@/lib/email";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerPhone,
      customerEmail,
      serviceId,
      serviceName,
      servicePrice,
      serviceDuration,
      appointmentDate,
      appointmentTime,
    } = body;

    // Validation
    if (!customerName || !customerPhone || !serviceId || !serviceName || !appointmentDate || !appointmentTime) {
      return NextResponse.json(
        { error: "Missing required fields: name, phone, service, date, and time are required." },
        { status: 400 }
      );
    }

    // Format date for display
    const dateObj = new Date(appointmentDate + "T12:00:00");
    const formattedDate = dateObj.toLocaleDateString("en-CA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Generate a booking ID (in production this comes from Prisma)
    const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`;

    // Build the booking record
    const booking = {
      id: bookingId,
      customerName,
      customerPhone,
      customerEmail: customerEmail || null,
      serviceId,
      serviceName,
      servicePrice,
      serviceDuration: serviceDuration || 30,
      appointmentDate,
      appointmentTime,
      formattedDate,
      status: "confirmed",
      whatsappNotified: false,
      smsNotified: false,
      createdAt: new Date().toISOString(),
    };

    // ──────────────────────────────────────
    // DATABASE SAVE (Prisma)
    // ──────────────────────────────────────

    const dbBooking = await prisma.booking.create({
      data: {
        customerName,
        customerPhone,
        customerEmail: customerEmail || null,
        serviceId,
        serviceName,
        servicePrice,
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        status: "confirmed",
      },
    });
    booking.id = dbBooking.id;

    // Upsert client record
    await prisma.client.upsert({
      where: { phone: customerPhone },
      update: {
        name: customerName,
        email: customerEmail || undefined,
        totalVisits: { increment: 1 },
        totalSpent: { increment: servicePrice },
        lastVisit: new Date(appointmentDate),
      },
      create: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail || null,
        totalVisits: 1,
        totalSpent: servicePrice,
        lastVisit: new Date(appointmentDate),
      },
    });

    console.log("[Booking] Created:", JSON.stringify(booking, null, 2));

    // ──────────────────────────────────────
    // NOTIFICATION 1: WhatsApp to Owner
    // ──────────────────────────────────────
    const ownerPhone = process.env.OWNER_PHONE || "+14039297321";
    const whatsappMessage = `🔔 New Booking Alert!\n👤 Client: ${customerName}\n✂️ Service: ${serviceName}\n📅 Date: ${formattedDate}\n⏰ Time: ${appointmentTime}\n💰 Price: $${servicePrice}\n📞 Phone: ${customerPhone}\n\nReply CONFIRM or CANCEL`;

    const whatsappSent = await sendWhatsApp({
      to: ownerPhone,
      message: whatsappMessage,
    });
    booking.whatsappNotified = whatsappSent;

    // ──────────────────────────────────────
    // NOTIFICATION 2: SMS to Customer
    // ──────────────────────────────────────
    const smsMessage = formatCustomerSMS({
      clientName: customerName,
      serviceName,
      date: formattedDate,
      time: appointmentTime,
    });

    const smsSent = await sendSMS(customerPhone, smsMessage);
    booking.smsNotified = smsSent;

    // ──────────────────────────────────────
    // NOTIFICATION 3: Email to Customer (if email provided)
    // ──────────────────────────────────────
    if (customerEmail) {
      await sendBookingConfirmationEmail({
        to: customerEmail,
        clientName: customerName,
        serviceName,
        date: formattedDate,
        time: appointmentTime,
        price: servicePrice,
      });
    }

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        customerName: booking.customerName,
        serviceName: booking.serviceName,
        servicePrice: booking.servicePrice,
        serviceDuration: booking.serviceDuration,
        appointmentDate: booking.appointmentDate,
        appointmentTime: booking.appointmentTime,
        formattedDate: booking.formattedDate,
        status: booking.status,
        whatsappNotified: booking.whatsappNotified,
        smsNotified: booking.smsNotified,
      },
    });
  } catch (error: any) {
    console.error("[Booking] Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking. Please try again or call us at 403-929-7321." },
      { status: 500 }
    );
  }
}
