// /api/booking/availability — returns available time slots for a given date and service duration
import { NextResponse } from "next/server";
import { HOURS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

// Helper: parse "9:00 AM" → { hour: 9, min: 0 }
function parseTime(t: string): { hour: number; min: number } {
  const [timePart, ampm] = t.split(" ");
  const [hStr, mStr] = timePart.split(":");
  let hour = parseInt(hStr);
  const min = parseInt(mStr);
  if (ampm === "PM" && hour !== 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  return { hour, min };
}

// Helper: format slot for display: "9:00 AM"
function formatSlotTime(hour: number, min: number): string {
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${min.toString().padStart(2, "0")} ${ampm}`;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const dateStr = searchParams.get("date"); // YYYY-MM-DD
  const durationStr = searchParams.get("duration"); // minutes

  if (!dateStr) {
    return NextResponse.json({ error: "date parameter required" }, { status: 400 });
  }

  const duration = parseInt(durationStr || "30");
  const slotInterval = parseInt(process.env.NEXT_PUBLIC_SLOT_INTERVAL_MINS || "30");
  const bufferMins = parseInt(process.env.NEXT_PUBLIC_APPOINTMENT_BUFFER_MINS || "0");

  // Get day of week from the date
  const requestDate = new Date(dateStr + "T12:00:00"); // noon to avoid timezone issues
  const dayIndex = requestDate.getDay(); // 0 = Sunday
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayName = dayNames[dayIndex];

  // Find business hours for this day
  const dayHours = HOURS.find(h => h.day === dayName);

  if (!dayHours || !dayHours.isOpen) {
    return NextResponse.json({ slots: [], closed: true });
  }

  const openTime = parseTime(dayHours.open);
  const closeTime = parseTime(dayHours.close);

  // Generate all possible slots
  const allSlots: string[] = [];
  let currentHour = openTime.hour;
  let currentMin = openTime.min;

  while (true) {
    // Check if this slot's appointment + buffer would finish before closing
    const slotEndMin = currentHour * 60 + currentMin + duration + bufferMins;
    const closeMin = closeTime.hour * 60 + closeTime.min;

    if (slotEndMin > closeMin) break;

    allSlots.push(formatSlotTime(currentHour, currentMin));

    // Advance by slot interval
    currentMin += slotInterval;
    if (currentMin >= 60) {
      currentHour += Math.floor(currentMin / 60);
      currentMin = currentMin % 60;
    }
  }

  // Check if date is in the past
  const now = new Date();
  const today = now.toISOString().split("T")[0];
  const isToday = dateStr === today;

  // Filter out past slots if today
  let availableSlots = allSlots;
  if (isToday) {
    const currentMinOfDay = now.getHours() * 60 + now.getMinutes();
    availableSlots = allSlots.filter(slot => {
      const parsed = parseTime(slot);
      return parsed.hour * 60 + parsed.min > currentMinOfDay;
    });
  }

  // Exclude already-booked slots by querying confirmed/blocked bookings for this date
  try {
    const startOfDay = new Date(dateStr + "T00:00:00.000Z");
    const endOfDay = new Date(dateStr + "T23:59:59.999Z");

    const existingBookings = await prisma.booking.findMany({
      where: {
        appointmentDate: { gte: startOfDay, lte: endOfDay },
        status: { in: ["confirmed", "blocked"] },
      },
      select: { appointmentTime: true },
    });

    if (existingBookings.length > 0) {
      // Build a set of occupied minute-ranges: [startMin, startMin + duration)
      const occupiedRanges = existingBookings.map((b) => {
        const parsed = parseTime(b.appointmentTime);
        const startMin = parsed.hour * 60 + parsed.min;
        return { start: startMin, end: startMin + duration };
      });

      availableSlots = availableSlots.filter((slot) => {
        const { hour, min } = parseTime(slot);
        const slotStart = hour * 60 + min;
        return !occupiedRanges.some(
          (r) => slotStart >= r.start && slotStart < r.end
        );
      });
    }
  } catch {
    // DB unavailable — return all slots (graceful degradation)
  }

  return NextResponse.json({
    date: dateStr,
    day: dayName,
    hours: `${dayHours.open} – ${dayHours.close}`,
    slots: availableSlots,
    closed: false,
  });
}
