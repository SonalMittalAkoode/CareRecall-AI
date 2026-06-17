import Link from "next/link";
import { Building2, ClipboardList, ShieldCheck, Stethoscope } from "lucide-react";

const roles = [
  { title: "Clinic Admin Dashboard", description: "Monitor clinic performance, teams, reports, summaries, storage and WhatsApp activity.", href: "/admin/dashboard", icon: Building2 },
  { title: "Receptionist Dashboard", description: "Book appointments, manage waiting queues, WhatsApp requests and reminders.", href: "/receptionist/dashboard", icon: ClipboardList },
  { title: "Doctor Dashboard", description: "Review appointments, start consultations, approve summaries and prepare prescriptions.", href: "/doctor/dashboard", icon: Stethoscope },
  { title: "Super Admin Dashboard", description: "Manage all clinics, users, subscriptions, platform activity and system-wide analytics.", href: "/super-admin/dashboard", icon: ShieldCheck },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 md:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl flex-col justify-center">
        <div className="mb-8">
          <div className="inline-flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white"><Stethoscope className="h-5 w-5" /></div>
            <div><p className="text-xl font-bold text-slate-950">CareRecall AI</p><p className="text-sm text-slate-500">Static healthcare workflow prototype</p></div>
          </div>
          <h1 className="mt-8 max-w-3xl text-[28px] font-bold text-slate-950 md:text-5xl">Select a dashboard to explore the clinic management flow.</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">No login, backend, database or external API is connected. Every screen uses realistic static mock data and temporary frontend interactions.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <article key={role.href} className="card flex flex-col p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon className="h-6 w-6" /></div>
                <h2 className="mt-5 text-xl font-semibold">{role.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{role.description}</p>
                <Link href={role.href} className="btn-primary mt-6 inline-flex justify-center px-4 py-2 text-sm">Open Dashboard</Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
