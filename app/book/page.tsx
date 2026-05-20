"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock, UserRound } from "lucide-react";
import { Nav } from "@/components/nav";
import { services, slots, staff } from "@/lib/data";

type SubmitState = "idle" | "saving" | "success" | "error";

export default function BookingPage() {
  const [serviceId, setServiceId] = useState(services[0].id);
  const [staffId, setStaffId] = useState(staff[0].id);
  const [date, setDate] = useState("2026-05-22");
  const [time, setTime] = useState(slots[1]);
  const [state, setState] = useState<SubmitState>("idle");

  const selectedService = useMemo(() => services.find((service) => service.id === serviceId) ?? services[0], [serviceId]);
  const selectedStaff = useMemo(() => staff.find((member) => member.id === staffId) ?? staff[0], [staffId]);

  async function handleSubmit(formData: FormData) {
    setState("saving");
    const payload = {
      customerName: String(formData.get("customerName")),
      customerEmail: String(formData.get("customerEmail")),
      customerPhone: String(formData.get("customerPhone")),
      serviceId,
      staffId,
      date,
      time,
      notes: String(formData.get("notes") ?? "")
    };

    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setState(response.ok ? "success" : "error");
  }

  return (
    <main>
      <Nav />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[1fr_360px]">
        <form action={handleSubmit} className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
          <div className="border-b border-ink/10 pb-5">
            <p className="text-sm font-semibold uppercase text-pine">New appointment</p>
            <h1 className="mt-2 text-3xl font-bold">Choose a service and time</h1>
          </div>

          <div className="mt-6 grid gap-6">
            <section>
              <h2 className="mb-3 text-base font-bold">Service</h2>
              <div className="grid gap-3 md:grid-cols-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setServiceId(service.id)}
                    className={`min-h-44 rounded-lg border p-4 text-left transition ${serviceId === service.id ? "border-pine bg-mint" : "border-ink/10 bg-white hover:border-pine/40"}`}
                  >
                    <span className="text-lg font-bold">{service.name}</span>
                    <span className="mt-2 block text-sm leading-6 text-ink/65">{service.description}</span>
                    <span className="mt-4 flex items-center justify-between text-sm font-bold">
                      {service.durationMins} min
                      <span className="text-pine">{service.price}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-base font-bold">Staff member</h2>
              <div className="grid gap-3 md:grid-cols-3">
                {staff.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setStaffId(member.id)}
                    className={`rounded-lg border p-4 text-left transition ${staffId === member.id ? "border-pine bg-mint" : "border-ink/10 bg-white hover:border-pine/40"}`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white">
                      <UserRound size={20} aria-hidden="true" />
                    </span>
                    <span className="mt-3 block font-bold">{member.name}</span>
                    <span className="block text-sm text-ink/60">{member.title}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-[220px_1fr]">
              <label className="block">
                <span className="mb-2 block text-sm font-bold">Date</span>
                <input
                  className="h-12 w-full rounded-lg border border-ink/15 px-3 outline-none focus:border-pine"
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
              </label>
              <div>
                <span className="mb-2 block text-sm font-bold">Available times</span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`h-12 rounded-lg border text-sm font-bold ${time === slot ? "border-coral bg-coral text-white" : "border-ink/10 bg-white hover:border-coral/50"}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <TextField label="Full name" name="customerName" placeholder="Jane Smith" />
              <TextField label="Email" name="customerEmail" placeholder="jane@email.com" type="email" />
              <TextField label="Phone" name="customerPhone" placeholder="+1 555 0100" />
              <label className="md:col-span-3">
                <span className="mb-2 block text-sm font-bold">Notes</span>
                <textarea name="notes" className="min-h-28 w-full rounded-lg border border-ink/15 p-3 outline-none focus:border-pine" placeholder="Anything the team should know?" />
              </label>
            </section>

            <button disabled={state === "saving"} className="rounded-lg bg-pine px-5 py-3 font-bold text-white shadow-soft hover:bg-pine/90 disabled:cursor-not-allowed disabled:opacity-60">
              {state === "saving" ? "Booking..." : "Confirm appointment"}
            </button>
            {state === "success" && <p className="rounded-lg bg-mint p-3 font-semibold text-pine">Appointment request created successfully.</p>}
            {state === "error" && <p className="rounded-lg bg-red-50 p-3 font-semibold text-red-700">Please check the form and try again.</p>}
          </div>
        </form>

        <aside className="h-fit rounded-xl border border-ink/10 bg-ink p-5 text-white shadow-soft">
          <p className="text-sm font-semibold uppercase text-white/60">Booking summary</p>
          <h2 className="mt-2 text-2xl font-bold">{selectedService.name}</h2>
          <div className="mt-6 space-y-4">
            <Summary icon={<Clock size={18} />} label={`${selectedService.durationMins} minutes`} />
            <Summary icon={<UserRound size={18} />} label={selectedStaff.name} />
            <Summary icon={<CheckCircle2 size={18} />} label={`${date} at ${time}`} />
          </div>
        </aside>
      </section>
    </main>
  );
}

function TextField({ label, name, placeholder, type = "text" }: { label: string; name: string; placeholder: string; type?: string }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-bold">{label}</span>
      <input required name={name} type={type} className="h-12 w-full rounded-lg border border-ink/15 px-3 outline-none focus:border-pine" placeholder={placeholder} />
    </label>
  );
}

function Summary({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
      <span className="text-gold">{icon}</span>
      <span className="font-semibold">{label}</span>
    </div>
  );
}
