import { Status, statusStyles } from "@/constants/statuses";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status as Status] ?? "bg-slate-100 text-slate-600 border-slate-200";

  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold", style)}>{status}</span>;
}
