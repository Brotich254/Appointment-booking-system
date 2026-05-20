import { addMinutes } from "date-fns";
import { NextResponse } from "next/server";
import { services } from "@/lib/data";
import { appointmentSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = appointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid appointment data", errors: parsed.error.flatten() }, { status: 400 });
  }

  const service = services.find((item) => item.id === parsed.data.serviceId);

  if (!service) {
    return NextResponse.json({ message: "Service not found" }, { status: 404 });
  }

  const startsAt = new Date(`${parsed.data.date}T${parsed.data.time}:00`);
  const endsAt = addMinutes(startsAt, service.durationMins);

  // Swap this object for prisma.appointment.create after DATABASE_URL is configured.
  const appointment = {
    id: crypto.randomUUID(),
    ...parsed.data,
    startsAt,
    endsAt,
    status: "PENDING"
  };

  return NextResponse.json({ appointment }, { status: 201 });
}
