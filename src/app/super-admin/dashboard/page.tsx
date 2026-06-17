"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bell, Building2, CalendarDays, CheckCircle2, CreditCard, Database, MessageCircle, ShieldAlert, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { Toast } from "@/components/common/toast";
import { StatusBadge } from "@/components/common/status-badge";
import { WelcomeBanner } from "@/components/dashboard/welcome-banner";
import { ClinicTable } from "@/components/super-admin/clinic-table";
import { PlatformHealthCard } from "@/components/super-admin/platform-health-card";
import { PlatformStats } from "@/components/super-admin/platform-stats";
import { SubscriptionOverview } from "@/components/super-admin/subscription-overview";
import { clinics } from "@/mocks/clinics";
import { platformActivity } from "@/mocks/platform-activity";
import { platformGrowth, platformStats, systemHealth } from "@/mocks/platform-analytics";

const icons = [Building2, ShieldCheck, Stethoscope, Users, CalendarDays, CheckCircle2, CreditCard, Bell, Database, MessageCircle, ShieldAlert, Bell];

export default function SuperAdminDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title="Good morning, Aarav"
        subtitle="Monitor all CareRecall AI clinics, users and platform operations from one place."
        actions={<>
          <button onClick={() => setToast("Add Clinic modal opened")} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50">Add Clinic</button>
          <button onClick={() => setToast("Platform reports opened")} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50">View Platform Reports</button>
          <Link href="/super-admin/subscriptions" className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50">Manage Subscriptions</Link>
        </>}
      />

      <PlatformStats stats={platformStats} icons={icons} />

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="card min-w-0 p-5">
          <h2 className="text-xl font-semibold">Platform growth</h2>
          <div className="mt-4 h-80 min-w-0">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={platformGrowth}>
                  <CartesianGrid stroke="#edf2f7" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="patients" stroke="#2563eb" fill="#dbeafe" strokeWidth={2} />
                  <Area type="monotone" dataKey="doctors" stroke="#16a34a" fill="#dcfce7" strokeWidth={2} />
                  <Area type="monotone" dataKey="clinics" stroke="#0f4c75" fill="#bae6fd" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : <div className="h-full rounded-lg bg-slate-50" />}
          </div>
        </div>
        <div className="card min-w-0 p-5">
          <h2 className="text-xl font-semibold">Appointment and consultation analytics</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Total appointments", "18,240"],
              ["Completed consultations", "12,840"],
              ["Cancelled appointments", "684"],
              ["No-shows", "312"],
              ["Completion rate", "89.4%"],
            ].map(([label, value]) => <div key={label} className="rounded-lg bg-slate-50 p-3"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}
          </div>
          <div className="mt-4 h-44 min-w-0">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformGrowth.slice(0, 6)}>
                  <XAxis dataKey="month" />
                  <Tooltip />
                  <Bar dataKey="clinics" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="doctors" fill="#16a34a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full rounded-lg bg-slate-50" />}
          </div>
        </div>
      </section>

      <ClinicTable clinics={clinics.slice(0, 6)} />

      <section className="grid gap-4 xl:grid-cols-3">
        <SubscriptionOverview />
        <PlatformHealthCard rows={systemHealth} />
        <div className="card p-5">
          <h2 className="text-xl font-semibold">Platform activity</h2>
          <div className="mt-4 space-y-3">
            {platformActivity.slice(0, 6).map((item) => (
              <div key={item.id} className="rounded-lg bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3"><p className="font-semibold">{item.activity}</p><StatusBadge status={item.severity} /></div>
                <p className="mt-1 text-sm text-slate-500">{item.clinic} - {item.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card min-w-0 p-5">
        <h2 className="text-xl font-semibold">Monthly platform signal</h2>
        <div className="mt-4 h-72 min-w-0">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={platformGrowth}>
                <CartesianGrid stroke="#edf2f7" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="clinics" stroke="#0f4c75" strokeWidth={3} />
                <Line type="monotone" dataKey="doctors" stroke="#2563eb" strokeWidth={3} />
                <Line type="monotone" dataKey="patients" stroke="#16a34a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          ) : <div className="h-full rounded-lg bg-slate-50" />}
        </div>
      </section>

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
