// import { LucideIcon } from "lucide-react";

export function StatCard({ label, value }: { label: string; value: string  }) {
  return (
    <article className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
          <p className="mt-2 text-[28px] font-bold text-slate-950">{value}</p>
        </div>
        
      </div>
    </article>
  );
}
