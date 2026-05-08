import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { sendSMS } from "@/lib/sms";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

    const [all, recent30, winback60, campaigns] = await Promise.all([
      prisma.client.count(),
      prisma.client.count({ where: { lastVisit: { gte: thirtyDaysAgo } } }),
      prisma.client.count({ where: { OR: [ { lastVisit: { lt: sixtyDaysAgo } }, { lastVisit: null } ] } }),
      prisma.campaign.findMany({ orderBy: { createdAt: 'desc' }, take: 20 })
    ]);

    return NextResponse.json({ stats: { all, recent30, winback60 }, campaigns });
  } catch (error) {
    console.error("GET Broadcast API error:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { message, audience, manualNumbers, scheduledAt } = await req.json();

    if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });

    let phoneNumbers: string[] = [];

    // Fetch Phone numbers based on audience
    if (audience === "manual") {
      phoneNumbers = manualNumbers.split(",").map((n: string) => n.trim()).filter(Boolean);
    } else {
      const thirtyDaysAgo = new Date(); thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const sixtyDaysAgo = new Date(); sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
      
      let clientFilter = {};
      if (audience === "recent") clientFilter = { lastVisit: { gte: thirtyDaysAgo } };
      if (audience === "winback") clientFilter = { OR: [ { lastVisit: { lt: sixtyDaysAgo } }, { lastVisit: null } ] };

      const targetClients = await prisma.client.findMany({
        where: clientFilter,
        select: { phone: true }
      });
      phoneNumbers = targetClients.map(c => c.phone);
    }

    if (phoneNumbers.length === 0) {
      return NextResponse.json({ error: "No valid recipients found for this audience." }, { status: 400 });
    }

    // In a real production system, if scheduling, we'd save to DB as "scheduled" and a cron job reads it.
    // For this prototype, we'll mark scheduled tasks as "scheduled" but immediate drops as "sent".
    // Let's actually execute Twilio dispatch for immediate runs right here.
    
    let dispatchStatus = "draft";
    
    if (scheduledAt) {
      dispatchStatus = "scheduled";
    } else {
      dispatchStatus = "sent";
      // Dispatch async (don't block the API return if it's huge, but we'll await a small map here)
      // Note: A true production system uses queueing (BullMQ/SQS).
      for (const number of phoneNumbers) {
         // Fire & forget to avoid timeout on large DBs
         sendSMS(number, message).catch(console.error);
      }
    }

    const campaign = await prisma.campaign.create({
      data: {
        message,
        audience,
        recipientCount: phoneNumbers.length,
        status: dispatchStatus,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        sentAt: scheduledAt ? null : new Date()
      }
    });

    return NextResponse.json({ success: true, campaign });
  } catch (error) {
    console.error("POST Broadcast API error:", error);
    return NextResponse.json({ error: "Failed to dispatch campaign" }, { status: 500 });
  }
}
