import { HardDrive } from "lucide-react";
import { Clinic } from "@/types/clinic";

export function StorageUsageCard({ clinic }: { clinic: Clinic }) {
  const percent = Math.round((clinic.storageUsed / clinic.storageLimit) * 100);
  const color = percent >= 90 ? "bg-red-500" : percent >= 75 ? "bg-amber-500" : "bg-blue-600";

  return (
    <article className="card p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700"><HardDrive className="h-5 w-5" /></div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{clinic.name}</h3>
          <p className="text-sm text-slate-500">{clinic.storageUsed} GB of {clinic.storageLimit} GB</p>
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{percent}% used</span>
        <span>{percent >= 90 ? "Critical" : percent >= 75 ? "Warning" : "Healthy"}</span>
      </div>
    </article>
  );
}
