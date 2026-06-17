"use client";

import { useState } from "react";
import { CalendarCheck, FileText, MessageCircle, Pill, UserRound } from "lucide-react";
import { appointments, consultations, patients } from "@/mocks/clinic";
import { StatusBadge } from "./common/status-badge";

const tabs = ["Overview", "Appointments", "Consultations", "Prescriptions", "Medical History", "Documents", "Communication"];
const timeline = ["Appointment booked", "Reminder sent", "Patient checked in", "Consultation completed", "Summary approved", "Prescription shared", "Follow-up scheduled"];

export function PatientProfile({ receptionistView = false }: { receptionistView?: boolean }) {
  const [tab, setTab] = useState("Overview");
  const patient = patients[0];

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-800">A</div>
          <div className="flex-1"><h1 className="text-[28px] font-bold">{patient.name}</h1><p className="text-sm text-slate-500">{patient.age} years, {patient.gender} - {patient.phone} - {patient.id}</p></div>
          <StatusBadge status="Confirmed" />
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto">{tabs.filter((item) => !receptionistView || !["Consultations", "Prescriptions", "Medical History", "Documents"].includes(item)).map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? "btn-primary shrink-0 px-3 py-2 text-sm" : "btn-muted shrink-0 px-3 py-2 text-sm"}>{item}</button>)}</div>
      </section>
      <section className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="card p-5">
          <h2 className="text-xl font-semibold">{tab}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">{[
            ["Existing conditions", receptionistView ? "Hidden for receptionist view" : patient.condition],
            ["Allergies", receptionistView ? "Hidden for receptionist view" : patient.allergies],
            ["Current medications", receptionistView ? "Hidden for receptionist view" : "Metformin 500 mg, Vitamin D3"],
            ["Previous visits", appointments.map((item) => `${item.time} ${item.type}`).join(", ")],
            ["Consultation notes", receptionistView ? "Not available" : consultations[0].summaryStatus],
            ["Communication", "WhatsApp reminders enabled"],
          ].map(([label, value]) => <div key={label} className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-semibold uppercase text-slate-400">{label}</p><p className="mt-2 text-sm font-semibold text-slate-700">{value}</p></div>)}</div>
        </div>
        <aside className="card p-5">
          <h2 className="text-xl font-semibold">Patient timeline</h2>
          <div className="mt-4 space-y-3">{timeline.map((event, index) => <div key={event} className="flex gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700">{[CalendarCheck, MessageCircle, UserRound, FileText, FileText, Pill, CalendarCheck].map((Icon, iconIndex) => iconIndex === index ? <Icon key={event} className="h-4 w-4" /> : null)}</div><div><p className="text-sm font-semibold">{event}</p><p className="text-xs text-slate-500">16 Jun 2026, {9 + index}:00 AM</p></div></div>)}</div>
        </aside>
      </section>
    </div>
  );
}
