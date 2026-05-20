import { CalendarDays, CheckCircle2, Clock3, UsersRound } from "lucide-react";
import { Nav } from "@/components/nav";
import { appointments, services, staff } from "@/lib/data";

const statusStyles = {
  Pending: "bg-gold/20 text-amber-800",
  Confirmed: "bg-mint text-pine",
  Completed: "bg-ink/10 text-ink"
};

export default function AdminPage() {
  const pending = appointments.filter((appointment) => appointment.status === "Pending").length;

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase text-pine">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">Appointments overview</h1>
          </div>
          <button className="w-fit rounded-lg bg-pine px-4 py-3 font-bold text-white shadow-soft hover:bg-pine/90">
            Export schedule
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <Stat icon={<CalendarDays size={22} />} label="Appointments" value={String(appointments.length)} />
          <Stat icon={<Clock3 size={22} />} label="Pending review" value={String(pending)} />
          <Stat icon={<UsersRound size={22} />} label="Staff online" value={String(staff.length)} />
          <Stat icon={<CheckCircle2 size={22} />} label="Services" value={String(services.length)} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-soft">
            <div className="grid grid-cols-[1.2fr_1fr_1fr_120px] gap-3 border-b border-ink/10 bg-cloud px-4 py-3 text-sm font-bold text-ink/70">
              <span>Customer</span>
              <span>Appointment</span>
              <span>Staff</span>
              <span>Status</span>
            </div>
            <div className="divide-y divide-ink/10">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="grid grid-cols-1 gap-3 px-4 py-4 text-sm md:grid-cols-[1.2fr_1fr_1fr_120px] md:items-center">
                  <div>
                    <p className="font-bold">{appointment.customerName}</p>
                    <p className="text-ink/55">{appointment.id}</p>
                  </div>
                  <div>
                    <p className="font-semibold">{appointment.serviceName}</p>
                    <p className="text-ink/55">
                      {appointment.date}, {appointment.time}
                    </p>
                  </div>
                  <p className="font-semibold">{appointment.staffName}</p>
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${statusStyles[appointment.status]}`}>{appointment.status}</span>
                </div>
              ))}
            </div>
          </section>

          <aside className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
            <h2 className="text-lg font-bold">Today&apos;s capacity</h2>
            <div className="mt-5 space-y-4">
              {staff.map((member, index) => (
                <div key={member.id}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-bold">{member.name}</span>
                    <span className="text-ink/55">{3 + index}/6</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-coral" style={{ width: `${(3 + index) * 16}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="text-pine">{icon}</div>
      <p className="mt-4 text-3xl font-bold">{value}</p>
      <p className="text-sm font-semibold text-ink/60">{label}</p>
    </div>
  );
}
