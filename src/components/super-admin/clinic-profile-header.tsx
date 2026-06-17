import Link from "next/link";
import { Building2 } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { Clinic } from "@/types/clinic";

export function ClinicProfileHeader({ clinic }: { clinic: Clinic }) {
  const storagePercent = Math.round((clinic.storageUsed / clinic.storageLimit) * 100);

  return (
    <section className="card p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <Building2 className="h-8 w-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[28px] font-bold">{clinic.name}</h1>
              <StatusBadge status={clinic.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{clinic.id} - {clinic.city}, {clinic.state}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge status={clinic.subscriptionPlan} />
              <StatusBadge status={clinic.whatsappStatus} />
              <StatusBadge status={`${storagePercent}% storage`} />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-muted px-4 py-2 text-sm">Edit Clinic</button>
          <button className="btn-muted px-4 py-2 text-sm">Suspend Clinic</button>
          <Link href="/admin/dashboard" className="btn-primary px-4 py-2 text-sm">Open Clinic Dashboard</Link>
        </div>
      </div>
    </section>
  );
}
