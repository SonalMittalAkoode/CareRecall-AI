"use client";

import { X } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { PlatformActivity } from "@/types/platform";

export function ActivityLogDrawer({ activity, onClose }: { activity: PlatformActivity | null; onClose: () => void }) {
  if (!activity) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40">
      <aside className="ml-auto h-full w-full max-w-md bg-white p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Activity details</h2>
            <p className="text-sm text-slate-500">{activity.timestamp}</p>
          </div>
          <button aria-label="Close activity details" onClick={onClose} className="rounded-lg border border-slate-200 p-2 text-slate-600">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <Detail label="Activity" value={activity.activity} />
          <Detail label="User" value={`${activity.user} (${activity.role})`} />
          <Detail label="Clinic" value={activity.clinic} />
          <Detail label="Module" value={activity.module} />
          <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span className="text-slate-500">Severity</span><StatusBadge status={activity.severity} /></div>
          <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span className="text-slate-500">Status</span><StatusBadge status={activity.status} /></div>
          <p className="rounded-lg bg-blue-50 p-3 leading-6 text-slate-700">{activity.details}</p>
        </div>
      </aside>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs uppercase text-slate-400">{label}</p><p className="mt-1 font-semibold">{value}</p></div>;
}
