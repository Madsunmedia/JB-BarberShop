// lib/sms.ts
// Twilio SMS to customer confirmation

/**
 * Send SMS via Twilio API
 */
export async function sendSMS(to: string, message: string): Promise<boolean> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;

  if (!accountSid || !authToken || !from || accountSid.includes("XXX")) {
    console.warn("[SMS] Twilio not configured. Skipping SMS to:", to);
    return false;
  }

  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    const body = new URLSearchParams({
      To: to,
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
      console.log("[SMS] Sent successfully to:", to);
      return true;
    }

    const errorBody = await res.text();
    console.error("[SMS] Twilio failed:", res.status, errorBody);
    return false;
  } catch (error) {
    console.error("[SMS] Error sending SMS:", error);
    return false;
  }
}

/**
 * Format customer confirmation SMS using CONTENT.md template
 */
export function formatCustomerSMS(data: {
  clientName: string;
  serviceName: string;
  date: string;
  time: string;
}): string {
  return `Hi ${data.clientName}! Your appointment at JB Barbershop is confirmed for ${data.date} at ${data.time}. Address: 410 13 St N, Lethbridge. See you soon! ☎ 403-929-7321`;
}
