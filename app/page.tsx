import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { Nav } from "@/components/nav";
import { services, staff } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Nav />
      <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-sm font-semibold text-pine">
            <Sparkles size={16} aria-hidden="true" />
            Appointment scheduling for service teams
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-normal text-ink md:text-7xl">
            Bookly
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
            A clean booking system for services, staff availability, customer appointments, and admin follow-up.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex items-center gap-2 rounded-lg bg-pine px-5 py-3 font-bold text-white shadow-soft hover:bg-pine/90" href="/book">
              Book appointment
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="inline-flex items-center rounded-lg border border-ink/15 px-5 py-3 font-bold text-ink hover:bg-white" href="/admin">
              View dashboard
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <Metric icon={<Clock size={20} />} label="Smart slots" value="6/day" />
            <Metric icon={<ShieldCheck size={20} />} label="Statuses" value="4 types" />
            <Metric icon={<Sparkles size={20} />} label="Staff" value={`${staff.length} pros`} />
          </div>
        </div>

        <div className="rounded-xl border border-ink/10 bg-white p-4 shadow-soft">
          <div className="overflow-hidden rounded-lg bg-ink text-white">
            <div className="grid grid-cols-7 gap-px bg-white/10 p-3 text-center text-xs text-white/60">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-px bg-white/10 p-3">
              {Array.from({ length: 35 }, (_, index) => {
                const day = index + 1;
                const active = [6, 9, 12, 17, 23].includes(day);
                return (
                  <div key={day} className={`aspect-square rounded-md p-2 text-sm ${active ? "bg-coral text-white" : "bg-white/5 text-white/70"}`}>
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {services.map((service) => (
              <div key={service.id} className="flex items-center justify-between rounded-lg border border-ink/10 p-4">
                <div>
                  <p className="font-bold">{service.name}</p>
                  <p className="text-sm text-ink/60">{service.durationMins} min</p>
                </div>
                <span className="font-bold text-pine">{service.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4">
      <div className="text-pine">{icon}</div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-sm text-ink/60">{label}</p>
    </div>
  );
}
