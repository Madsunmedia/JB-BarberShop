import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { sendSMS } from "@/lib/sms";
import { BUSINESS } from "@/lib/constants";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { clientName, clientPhone } = await req.json();

    if (!clientPhone) {
      return NextResponse.json({ error: "Client phone number is missing." }, { status: 400 });
    }

    // You would ideally pull this from the DB Offer configuration or ENV, 
    // but building the template from CONTENT.md here.
    const reviewLink = BUSINESS.googleMaps;
    const txtName = clientName.split(" ")[0]; // just first name
    
    const message = `Hi ${txtName}! Thanks for visiting JB Barbershop 🙏 We'd love your feedback! Leave us a Google review: ${reviewLink} \nIt only takes 30 seconds! — Jeet & Team`;

    await sendSMS(clientPhone, message);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("POST Review Request Error:", error);
    return NextResponse.json({ error: "Failed to send review request SMS." }, { status: 500 });
  }
}
