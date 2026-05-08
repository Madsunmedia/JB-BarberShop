// lib/ics.ts
// Generate .ics (iCalendar) file content for "Add to Calendar" feature

interface CalendarEvent {
  title: string;
  description: string;
  location: string;
  startDate: Date;
  durationMinutes: number;
}

/**
 * Format a Date object to iCalendar DTSTART format: YYYYMMDDTHHMMSS
 */
function formatICSDate(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    "T" +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    "00"
  );
}

/**
 * Generate an ICS file string for a booking event
 */
export function generateICS(event: CalendarEvent): string {
  const start = formatICSDate(event.startDate);

  const endDate = new Date(event.startDate.getTime() + event.durationMinutes * 60 * 1000);
  const end = formatICSDate(endDate);

  // Unique event ID
  const uid = `booking-${Date.now()}@jbbarbershop.ca`;

  // Escape special characters for ICS
  const escDesc = event.description.replace(/\n/g, "\\n").replace(/,/g, "\\,");
  const escLoc = event.location.replace(/,/g, "\\,");
  const escTitle = event.title.replace(/,/g, "\\,");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JB Barbershop//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escTitle}`,
    `DESCRIPTION:${escDesc}`,
    `LOCATION:${escLoc}`,
    "STATUS:CONFIRMED",
    `ORGANIZER;CN=JB Barbershop:mailto:ijbbarbershop@gmail.com`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Appointment at JB Barbershop in 30 minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/**
 * Create a booking-specific calendar event
 */
export function createBookingCalendarEvent(data: {
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "10:00 AM"
  durationMinutes: number;
  price: number;
}): string {
  // Parse time to 24h format
  const [timePart, ampm] = data.time.split(" ");
  const [hourStr, minStr] = timePart.split(":");
  let hour = parseInt(hourStr);
  const min = parseInt(minStr);

  if (ampm?.toUpperCase() === "PM" && hour !== 12) hour += 12;
  if (ampm?.toUpperCase() === "AM" && hour === 12) hour = 0;

  // Build the start Date
  const [year, month, day] = data.date.split("-").map(Number);
  const startDate = new Date(year, month - 1, day, hour, min);

  return generateICS({
    title: `${data.serviceName} — JB Barbershop`,
    description: `Your appointment at JB Barbershop\\nService: ${data.serviceName}\\nPrice: $${data.price}\\nPhone: 403-929-7321`,
    location: "410 13 Street North, Lethbridge, Alberta T1H 2S2, Canada",
    startDate,
    durationMinutes: data.durationMinutes,
  });
}
