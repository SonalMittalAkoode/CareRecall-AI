"use client";

import { Activity, CalendarDays, CheckCircle2, Clock, Pill, Stethoscope, Users } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";
import { appointments, activityLogs, chartData, consultations, doctors } from "@/mocks/clinic";
import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import { WelcomeBanner } from "./welcome-banner";
import { StatCard } from "./stat-card";

type Role = "admin" | "receptionist" | "doctor";

const copy = {
  admin: { title: "Good morning, Clinic Admin", subtitle: "Here is what is happening in your clinic today.", buttons: ["Add Doctor", "Add Receptionist", "View Reports"], stats: ["Today's Appointments", "Active Doctors", "Total Patients", "Completed Consultations", "Pending Summaries", "Prescriptions Shared"] },
  receptionist: { title: "Welcome back", subtitle: "Manage today's appointments and patient flow.", buttons: ["Book Appointment", "Register Patient"], stats: ["Today's Appointments", "Waiting Patients", "Confirmed Appointments", "Pending WhatsApp Requests", "Cancelled Appointments", "Available Doctors"] },
  doctor: { title: "Good morning, Dr. Sarah Mehta", subtitle: "You have 8 appointments scheduled today.", buttons: ["View Waiting Queue", "Start Next Consultation"], stats: ["Today's Appointments", "Waiting Patients", "Completed Consultations", "Pending Summaries", "Draft Prescriptions", "Follow-ups Due"] },
};

const icons = [CalendarDays, Stethoscope, Users, CheckCircle2, Clock, Pill];

export function DashboardPage({ role }: { role: Role }) {
  const [toast, setToast] = useState("");
  const [rows, setRows] = useState(appointments);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-6">
      <WelcomeBanner title={copy[role].title} subtitle={copy[role].subtitle} actions={copy[role].buttons.map((button) => <button key={button} onClick={() => setToast(`${button} opened`)} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50">{button}</button>)} />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {copy[role].stats.map((label, index) => <StatCard key={label} label={label} value={["42", "12", "3,284", "31", "6", "24"][index]} detail={["Today", "On duty", "All records", "This week", "Needs review", "Shared"][index]} icon={icons[index]} />)}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Appointment analytics</h2>
            <StatusBadge status="Connected" />
          </div>
          <div className="h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#edf2f7" />
                  <XAxis dataKey="day" tickLine={false} />
                  <YAxis tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="appointments" stroke="#2563eb" strokeWidth={3} />
                  <Line type="monotone" dataKey="completed" stroke="#16a34a" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            ) : <div className="h-full rounded-lg bg-slate-50" />}
          </div>
        </div>
        <div className="card p-5">
          <h2 className="text-xl font-semibold">WhatsApp activity</h2>
          <div className="mt-4 h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="day" />
                  <Tooltip />
                  <Bar dataKey="appointments" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full rounded-lg bg-slate-50" />}
          </div>
        </div>
      </section>

      {role === "doctor" ? <DoctorFocus /> : <AppointmentWorklist rows={rows} setRows={setRows} role={role} />}

      <section className="grid gap-4 lg:grid-cols-4">
        <InfoCard title="System status" items={["WhatsApp Connected", "Local Storage Active", "Last Backup 08:30 AM", "Storage Usage 64%"]} />
        <InfoCard title="Recent activity" items={activityLogs.slice(0, 4)} />
        <InfoCard title="Doctor availability" items={doctors.map((doctor) => `${doctor.name} - ${doctor.status}`)} />
        <div className="card p-5">
          <h2 className="text-xl font-semibold">Appointment sources</h2>
          <div className="mt-4 h-48">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <Area dataKey="completed" fill="#dbeafe" stroke="#2563eb" />
                  <Tooltip />
                </AreaChart>
              </ResponsiveContainer>
            ) : <div className="h-full rounded-lg bg-slate-50" />}
          </div>
        </div>
      </section>

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function AppointmentWorklist({ rows, setRows, role }: { rows: typeof appointments; setRows: (rows: typeof appointments) => void; role: Role }) {
  const update = (index: number, status: string) => setRows(rows.map((row, rowIndex) => (rowIndex === index ? { ...row, status } : row)));

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <h2 className="text-xl font-semibold">{role === "admin" ? "Recent consultations" : "Main appointment table"}</h2>
        <button className="btn-soft px-3 py-2 text-sm">View all</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{(role === "admin" ? ["Patient", "Doctor", "Date", "Summary Status", "Prescription Status", "Action"] : ["Time", "Patient", "Doctor", "Type", "Source", "Status", "Actions"]).map((heading) => <th key={heading} className="px-5 py-3 font-bold">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {role === "admin" ? consultations.map((row) => (
              <tr key={`${row.patient}-${row.date}`} className="border-t border-slate-100">
                <td className="px-5 py-4 font-semibold">{row.patient}</td><td className="px-5 py-4">{row.doctor}</td><td className="px-5 py-4">{row.date}</td><td className="px-5 py-4"><StatusBadge status={row.summaryStatus} /></td><td className="px-5 py-4"><StatusBadge status={row.prescriptionStatus} /></td><td className="px-5 py-4"><button className="btn-soft px-3 py-1.5 text-xs">Review</button></td>
              </tr>
            )) : rows.map((row, index) => (
              <tr key={`${row.time}-${row.patient}`} className="border-t border-slate-100">
                <td className="px-5 py-4 font-semibold">{row.time}</td><td className="px-5 py-4">{row.patient}</td><td className="px-5 py-4">{row.doctor}</td><td className="px-5 py-4">{row.type}</td><td className="px-5 py-4">{row.source}</td><td className="px-5 py-4"><StatusBadge status={row.status} /></td>
                <td className="px-5 py-4"><div className="flex flex-wrap gap-2">{["Confirm", "Reschedule", "Cancel", "Mark Arrived", "Mark Waiting"].map((action) => <button key={action} onClick={() => update(index, action === "Cancel" ? "Cancelled" : action === "Confirm" ? "Confirmed" : action.replace("Mark ", ""))} className="btn-muted px-2 py-1 text-xs">{action}</button>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DoctorFocus() {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="card p-5">
        <h2 className="text-xl font-semibold">Today&apos;s appointment timeline</h2>
        <div className="mt-4 space-y-3">{appointments.map((appointment) => <div key={`${appointment.time}-${appointment.patient}`} className="flex gap-3 rounded-lg border border-slate-100 p-3"><div className="font-bold text-blue-700">{appointment.time}</div><div><p className="font-semibold">{appointment.patient}</p><p className="text-sm text-slate-500">{appointment.type} with {appointment.doctor}</p></div><div className="ml-auto"><StatusBadge status={appointment.status} /></div></div>)}</div>
      </div>
      <div className="card p-5">
        <h2 className="text-xl font-semibold">Next appointment</h2>
        <div className="mt-4 rounded-lg bg-blue-50 p-4">
          <p className="text-sm text-blue-700">09:00 AM</p><p className="mt-1 text-2xl font-bold">Ananya Sharma</p><p className="mt-2 text-sm text-slate-600">Diabetes follow-up, glucose log review, medication adherence check.</p>
          <a href="/doctor/consultations/consultation-001" className="btn-primary mt-4 inline-flex px-4 py-2 text-sm">Start consultation</a>
        </div>
        <InfoCard title="Follow-up reminders" items={["Meera Nair - migraine review", "Kabir Khan - asthma control test", "Rohan Iyer - BP reading update"]} compact />
      </div>
    </section>
  );
}

function InfoCard({ title, items, compact = false }: { title: string; items: string[]; compact?: boolean }) {
  return (
    <div className={compact ? "mt-4" : "card p-5"}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4 space-y-3">{items.map((item) => <div key={item} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><Activity className="h-4 w-4 text-blue-600" /><span>{item}</span></div>)}</div>
    </div>
  );
}
