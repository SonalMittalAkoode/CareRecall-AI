import { LucideIcon } from "lucide-react";
import { PlatformStat } from "@/types/platform";

export function PlatformStats({ stats, icons }: { stats: PlatformStat[]; icons: LucideIcon[] }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {stats.map((stat, index) => {
        const Icon = icons[index % icons.length];
        return (
          <article key={stat.label} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">{stat.label}</p>
                <p className="mt-2 text-[28px] font-bold text-slate-950">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-blue-700">{stat.trend}</p>
                <p className="mt-1 text-xs text-slate-500">{stat.helper}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
