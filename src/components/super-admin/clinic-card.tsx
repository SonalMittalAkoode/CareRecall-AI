import Link from "next/link";
import { Building2 } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { Clinic } from "@/types/clinic";

export function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <article className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold">{clinic.name}</h3>
            <p className="text-sm text-slate-500">{clinic.city}, {clinic.state}</p>
          </div>
        </div>
        <StatusBadge status={clinic.status} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <Metric label="Doctors" value={clinic.doctorCount} />
        <Metric label="Patients" value={clinic.patientCount.toLocaleString("en-IN")} />
        <Metric label="Storage" value={`${Math.round((clinic.storageUsed / clinic.storageLimit) * 100)}%`} />
      </div>
      <Link href={`/super-admin/clinics/${clinic.id}`} className="btn-soft mt-4 inline-flex px-3 py-2 text-sm">View Clinic</Link>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-lg bg-slate-50 p-2"><p className="text-xs text-slate-500">{label}</p><p className="font-bold">{value}</p></div>;
}
