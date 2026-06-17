"use client";

import { useMemo, useState } from "react";
import { Download, Plus, X } from "lucide-react";
import { Toast } from "@/components/common/toast";
import { ClinicFilterBar } from "@/components/super-admin/clinic-filter-bar";
import { ClinicTable } from "@/components/super-admin/clinic-table";
import { clinics as initialClinics } from "@/mocks/clinics";
import { Clinic } from "@/types/clinic";

export default function SuperAdminClinicsPage() {
  const [search, setSearch] = useState("");
  const [clinics, setClinics] = useState(initialClinics);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const rows = useMemo(() => clinics.filter((clinic) => JSON.stringify(clinic).toLowerCase().includes(search.toLowerCase())), [clinics, search]);

  const addClinic = () => {
    const next: Clinic = { ...initialClinics[0], id: `clinic-${String(clinics.length + 1).padStart(3, "0")}`, name: "New Demo Clinic", logo: "ND", city: "Delhi", state: "Delhi", adminName: "Demo Admin", status: "Pending", createdAt: "17 Jun 2026" };
    setClinics((current) => [next, ...current]);
    setModalOpen(false);
    setToast("Clinic added to this session");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div><h1 className="text-[28px] font-bold">Clinics</h1><p className="mt-1 text-sm text-slate-500">Manage all registered CareRecall AI clinics and operating status.</p></div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setModalOpen(true)} className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"><Plus className="h-4 w-4" /> Add Clinic</button>
          <button onClick={() => setToast("Clinic export prepared")} className="btn-muted inline-flex items-center gap-2 px-4 py-2 text-sm"><Download className="h-4 w-4" /> Export List</button>
        </div>
      </div>
      <ClinicFilterBar search={search} onSearch={setSearch} extraFilters={["All states", "All plans", "All statuses", "WhatsApp status", "Storage status"]} />
      <ClinicTable clinics={rows} />
      {modalOpen && <AddClinicModal onClose={() => setModalOpen(false)} onSubmit={addClinic} />}
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function AddClinicModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: () => void }) {
  const fields = ["Clinic Name", "Clinic ID", "Clinic Type", "Clinic Admin Name", "Email", "Phone", "Address", "City", "State", "Number of Doctors", "Subscription Plan", "WhatsApp Number", "Storage Limit", "Status"];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Add Clinic</h2>
          <button type="button" onClick={onClose} aria-label="Close modal" className="rounded-lg border border-slate-200 p-2"><X className="h-4 w-4" /></button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field} className="text-sm font-semibold text-slate-700">
              {field}
              <input className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" placeholder={field} />
            </label>
          ))}
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-muted px-4 py-2 text-sm">Cancel</button>
          <button className="btn-primary px-4 py-2 text-sm">Add Clinic</button>
        </div>
      </form>
    </div>
  );
}
