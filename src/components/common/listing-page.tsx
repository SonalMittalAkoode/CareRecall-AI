"use client";

import { useMemo, useState } from "react";
import { CalendarDays, FileText, MoreHorizontal, Plus, Users } from "lucide-react";
import { appointments, consultations, doctors, patients, receptionists } from "@/mocks/clinic";
import { PageTools } from "./page-tools";
import { StatusBadge } from "./status-badge";
import { Toast } from "./toast";

const datasets = { appointments, consultations, doctors, patients, receptionists };

export function ListingPage({ title, description, dataset = "appointments", medical = true }: { title: string; description: string; dataset?: keyof typeof datasets; medical?: boolean }) {
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const rows = useMemo(() => datasets[dataset].filter((row) => JSON.stringify(row).toLowerCase().includes(search.toLowerCase())), [dataset, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[28px] font-bold">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <button onClick={() => setToast(`${title} drawer opened`)} className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"><Plus className="h-4 w-4" /> Add or view</button>
      </div>
      <PageTools search={search} onSearch={setSearch} onAdd={() => setToast("Static drawer submitted")} />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Detail</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr>
              </thead>
              <tbody>{rows.map((row, index) => <Row key={index} row={row as Record<string, unknown>} medical={medical} />)}</tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500"><span>Showing {rows.length} records</span><div className="flex gap-2"><button className="btn-muted px-3 py-1.5">Prev</button><button className="btn-muted px-3 py-1.5">Next</button></div></div>
        </div>
        <aside className="space-y-4">
          <QuickCard title="Today snapshot" lines={["42 appointments", "9 WhatsApp requests", "6 pending summaries"]} icon={<CalendarDays className="h-5 w-5" />} />
          <QuickCard title="Empty state preview" lines={["No failed messages", "No cancelled check-ins", "No missing files"]} icon={<FileText className="h-5 w-5" />} />
          <QuickCard title="Team queue" lines={["Front desk active", "Two doctors available", "One room cleaning"]} icon={<Users className="h-5 w-5" />} />
        </aside>
      </div>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function Row({ row, medical }: { row: Record<string, unknown>; medical: boolean }) {
  const name = String(row.name ?? row.patient ?? row.doctor ?? "Clinic record");
  const detail = medical ? String(row.condition ?? row.specialty ?? row.type ?? row.date ?? row.shift ?? "Static record") : String(row.city ?? row.source ?? row.desk ?? "Front desk record");
  const status = String(row.status ?? row.summaryStatus ?? row.prescriptionStatus ?? "Scheduled");
  return (
    <tr className="border-t border-slate-100">
      <td className="px-5 py-4 font-semibold">{name}</td>
      <td className="px-5 py-4 text-slate-600">{detail}</td>
      <td className="px-5 py-4"><StatusBadge status={status} /></td>
      <td className="px-5 py-4"><button className="btn-muted inline-flex items-center gap-2 px-3 py-1.5 text-xs"><MoreHorizontal className="h-4 w-4" /> View</button></td>
    </tr>
  );
}

function QuickCard({ title, lines, icon }: { title: string; lines: string[]; icon: React.ReactNode }) {
  return <div className="card p-4"><div className="flex items-center gap-3"><div className="rounded-lg bg-blue-50 p-2 text-blue-700">{icon}</div><h2 className="text-base font-semibold">{title}</h2></div><div className="mt-4 space-y-2">{lines.map((line) => <div key={line} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">{line}</div>)}</div></div>;
}
