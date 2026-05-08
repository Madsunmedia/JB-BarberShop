// lib/email.ts
// Gmail SMTP notification — used as final fallback when WhatsApp/SMS fail

import nodemailer from "nodemailer";

/**
 * Send a fallback email notification to the business owner
 */
export async function sendFallbackEmail(subject: string, body: string): Promise<boolean> {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  const ownerEmail = process.env.OWNER_EMAIL || "ijbbarbershop@gmail.com";

  if (!gmailUser || !gmailPass || gmailPass.includes("xxxx")) {
    console.warn("[Email] Gmail credentials not configured. Cannot send fallback email.");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: gmailUser,
      to: ownerEmail,
      subject,
      text: body,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #333; border-radius: 8px; background: #1A1A1A; color: #fff;">
          <h2 style="color: #C9A84C; border-bottom: 2px solid #C9A84C; padding-bottom: 12px; margin-bottom: 16px;">
            ${subject}
          </h2>
          <pre style="white-space: pre-wrap; font-family: inherit; color: #ccc; line-height: 1.6;">${body}</pre>
          <hr style="border-color: #333; margin: 24px 0;" />
          <p style="color: #888; font-size: 12px;">This is an automated notification from jbbarbershop.ca</p>
        </div>
      `,
    });

    console.log("[Email] Fallback notification sent to:", ownerEmail);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send fallback email:", error);
    return false;
  }
}

/**
 * Send booking confirmation email to the customer
 */
export async function sendBookingConfirmationEmail(data: {
  to: string;
  clientName: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
}): Promise<boolean> {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPass || gmailPass.includes("xxxx")) {
    console.warn("[Email] Gmail not configured. Skipping booking confirmation email.");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"JB Barbershop" <${gmailUser}>`,
      to: data.to,
      subject: `Booking Confirmed — ${data.serviceName} on ${data.date}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; background: #1A1A1A; color: #fff; border-radius: 8px;">
          <div style="text-align: center; padding: 16px 0; border-bottom: 2px solid #C9A84C; margin-bottom: 24px;">
            <h1 style="color: #C9A84C; margin: 0; font-size: 24px;">JB Barbershop</h1>
            <p style="color: #888; margin: 4px 0 0;">Booking Confirmation</p>
          </div>
          
          <p style="color: #ccc;">Hi ${data.clientName},</p>
          <p style="color: #ccc;">Your appointment is confirmed! Here are your details:</p>
          
          <div style="background: #242424; padding: 20px; border-radius: 8px; border-left: 4px solid #C9A84C; margin: 20px 0;">
            <p style="margin: 8px 0;"><strong style="color: #C9A84C;">✂️ Service:</strong> <span style="color: #fff;">${data.serviceName}</span></p>
            <p style="margin: 8px 0;"><strong style="color: #C9A84C;">📅 Date:</strong> <span style="color: #fff;">${data.date}</span></p>
            <p style="margin: 8px 0;"><strong style="color: #C9A84C;">⏰ Time:</strong> <span style="color: #fff;">${data.time}</span></p>
            <p style="margin: 8px 0;"><strong style="color: #C9A84C;">💰 Price:</strong> <span style="color: #fff;">$${data.price}</span></p>
          </div>
          
          <div style="background: #242424; padding: 16px; border-radius: 8px; margin: 16px 0;">
            <p style="margin: 4px 0; color: #ccc;"><strong>📍</strong> 410 13 Street North, Lethbridge, AB</p>
            <p style="margin: 4px 0; color: #ccc;"><strong>☎️</strong> 403-929-7321</p>
          </div>
          
          <p style="color: #888; font-size: 14px; margin-top: 24px;">See you soon! — Jeet & the JB Barbershop Team</p>
        </div>
      `,
    });

    console.log("[Email] Booking confirmation sent to:", data.to);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send confirmation:", error);
    return false;
  }
}
