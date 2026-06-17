import { Activity } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";

export function PlatformHealthCard({ rows }: { rows: { label: string; status: string; detail: string }[] }) {
  return (
    <div className="card p-5">
      <h2 className="text-xl font-semibold">System health</h2>
      <div className="mt-4 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-700"><Activity className="h-4 w-4" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{row.label}</p>
              <p className="text-sm text-slate-500">{row.detail}</p>
            </div>
            <StatusBadge status={row.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
