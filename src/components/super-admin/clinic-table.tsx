"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import { Clinic } from "@/types/clinic";

export function ClinicTable({ clinics }: { clinics: Clinic[] }) {
  const [rows, setRows] = useState(clinics);
  const [toast, setToast] = useState("");

  const totals = useMemo(() => rows.reduce((sum, clinic) => sum + clinic.patientCount, 0), [rows]);
  const updateStatus = (id: string, status: Clinic["status"]) => {
    setRows((current) => current.map((clinic) => (clinic.id === id ? { ...clinic, status } : clinic)));
    setToast(`Clinic ${status.toLowerCase()} in this session`);
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-1 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Clinic directory</h2>
          <p className="text-sm text-slate-500">{rows.length} clinics, {totals.toLocaleString("en-IN")} patients monitored</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{["Clinic", "Clinic ID", "Location", "Clinic Admin", "Doctors", "Receptionists", "Patients", "Subscription", "Storage Used", "Status", "Actions"].map((heading) => <th key={heading} className="px-5 py-3 font-bold">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((clinic) => (
              <tr key={clinic.id} className="border-t border-slate-100 align-top">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">{clinic.logo}</div>
                    <div><p className="font-semibold">{clinic.name}</p><p className="text-xs text-slate-500">{clinic.type}</p></div>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-600">{clinic.id}</td>
                <td className="px-5 py-4 text-slate-600">{clinic.city}, {clinic.state}</td>
                <td className="px-5 py-4">{clinic.adminName}</td>
                <td className="px-5 py-4">{clinic.doctorCount}</td>
                <td className="px-5 py-4">{clinic.receptionistCount}</td>
                <td className="px-5 py-4">{clinic.patientCount.toLocaleString("en-IN")}</td>
                <td className="px-5 py-4"><StatusBadge status={clinic.subscriptionPlan} /></td>
                <td className="px-5 py-4">{clinic.storageUsed} / {clinic.storageLimit} GB</td>
                <td className="px-5 py-4"><StatusBadge status={clinic.status} /></td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/super-admin/clinics/${clinic.id}`} className="btn-soft px-3 py-1.5 text-xs">View</Link>
                    <button onClick={() => setToast("Edit clinic modal opened")} className="btn-muted px-3 py-1.5 text-xs">Edit</button>
                    <button onClick={() => updateStatus(clinic.id, clinic.status === "Suspended" ? "Active" : "Suspended")} className="btn-muted px-3 py-1.5 text-xs">{clinic.status === "Suspended" ? "Activate" : "Suspend"}</button>
                    <button aria-label="More clinic actions" className="btn-muted px-2 py-1.5 text-xs"><MoreHorizontal className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
