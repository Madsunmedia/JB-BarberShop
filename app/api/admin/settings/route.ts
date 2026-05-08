import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const DEFAULTS: Record<string, string> = {
  phoneToNotify: process.env.OWNER_PHONE ?? "+14039297321",
  emailToNotify: process.env.EMAIL_USER ?? "ijbbarbershop@gmail.com",
  shopBuffer: "15",
  advanceLimit: "30",
};

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const rows = await prisma.setting.findMany();
    const settings: Record<string, string> = { ...DEFAULTS };
    for (const row of rows) {
      settings[row.key] = row.value;
    }
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ settings: DEFAULTS });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const allowed = ["phoneToNotify", "emailToNotify", "shopBuffer", "advanceLimit"];

    await Promise.all(
      allowed
        .filter((k) => body[k] !== undefined)
        .map((k) =>
          prisma.setting.upsert({
            where: { key: k },
            update: { value: String(body[k]) },
            create: { key: k, value: String(body[k]) },
          })
        )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Settings save error:", error);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
