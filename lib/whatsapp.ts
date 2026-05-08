// lib/whatsapp.ts
// WhatsApp notification sender — CallMeBot primary, Twilio fallback

import { sendFallbackEmail } from "./email";

interface WhatsAppMessage {
  to: string; // phone number
  message: string;
}

/**
 * Send WhatsApp message using CallMeBot API (free, no account needed for dev)
 * Setup: Message the bot at https://www.callmebot.com/blog/free-api-whatsapp-messages/
 */
async function sendCallMeBot(phone: string, message: string): Promise<boolean> {
  const apiKey = process.env.CALLMEBOT_APIKEY;
  const callMeBotPhone = process.env.CALLMEBOT_PHONE;

  if (!apiKey || !callMeBotPhone || apiKey.includes("XXX") || apiKey.includes("get-from")) {
    console.warn("[WhatsApp] CallMeBot not configured. Skipping.");
    return false;
  }

  try {
    const encodedMsg = encodeURIComponent(message);
    const url = `https://api.callmebot.com/whatsapp.php?phone=${callMeBotPhone}&text=${encodedMsg}&apikey=${apiKey}`;

    const res = await fetch(url, { method: "GET" });

    if (res.ok) {
      console.log("[WhatsApp] CallMeBot message sent successfully.");
      return true;
    }

    console.error("[WhatsApp] CallMeBot failed:", res.status, await res.text());
    return false;
  } catch (error) {
    console.error("[WhatsApp] CallMeBot error:", error);
    return false;
  }
}

/**
 * Send WhatsApp message using Twilio WhatsApp Sandbox
 */
async function sendTwilioWhatsApp(to: string, message: string): Promise<boolean> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;

  if (!accountSid || !authToken || !from || accountSid.includes("XXX")) {
    console.warn("[WhatsApp] Twilio not configured. Skipping.");
    return false;
  }

  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    const body = new URLSearchParams({
      To: `whatsapp:${to}`,
      From: from,
      Body: message,
    });

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${accountSid}:${authToken}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (res.ok) {
      console.log("[WhatsApp] Twilio message sent successfully.");
      return true;
    }

    console.error("[WhatsApp] Twilio failed:", res.status, await res.text());
    return false;
  } catch (error) {
    console.error("[WhatsApp] Twilio error:", error);
    return false;
  }
}

/**
 * Main WhatsApp sender — tries CallMeBot → Twilio → Email fallback
 * Returns true if any method succeeded
 */
export async function sendWhatsApp({ to, message }: WhatsAppMessage): Promise<boolean> {
  console.log("[WhatsApp] Attempting to send notification...");

  // Try CallMeBot first (free)
  const callMeBotResult = await sendCallMeBot(to, message);
  if (callMeBotResult) return true;

  // Try Twilio fallback
  const twilioResult = await sendTwilioWhatsApp(to, message);
  if (twilioResult) return true;

  // Final fallback: email notification
  console.warn("[WhatsApp] All WhatsApp methods failed. Falling back to email.");
  try {
    await sendFallbackEmail(
      "WhatsApp Notification Failed — Booking Alert",
      message
    );
    console.log("[WhatsApp] Email fallback sent successfully.");
    return true;
  } catch (emailError) {
    console.error("[WhatsApp] Email fallback also failed:", emailError);
    return false;
  }
}
