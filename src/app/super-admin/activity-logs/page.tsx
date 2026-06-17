"use client";

import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/common/status-badge";
import { ActivityLogDrawer } from "@/components/super-admin/activity-log-drawer";
import { ClinicFilterBar } from "@/components/super-admin/clinic-filter-bar";
import { platformActivity } from "@/mocks/platform-activity";
import { PlatformActivity } from "@/types/platform";

export default function ActivityLogsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PlatformActivity | null>(null);
  const rows = useMemo(() => platformActivity.filter((activity) => JSON.stringify(activity).toLowerCase().includes(search.toLowerCase())), [search]);

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">Activity Logs</h1><p className="mt-1 text-sm text-slate-500">Platform audit trail across clinics, users and system modules.</p></div>
      <ClinicFilterBar search={search} onSearch={setSearch} extraFilters={["Clinic", "User Role", "Activity Type", "Date", "Severity"]} />
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Timestamp", "User", "Role", "Clinic", "Activity", "Module", "Severity", "Status", "Action"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead>
            <tbody>{rows.map((activity) => <tr key={activity.id} className="border-t border-slate-100"><td className="px-5 py-4">{activity.timestamp}</td><td className="px-5 py-4 font-semibold">{activity.user}</td><td className="px-5 py-4">{activity.role}</td><td className="px-5 py-4">{activity.clinic}</td><td className="px-5 py-4">{activity.activity}</td><td className="px-5 py-4">{activity.module}</td><td className="px-5 py-4"><StatusBadge status={activity.severity} /></td><td className="px-5 py-4"><StatusBadge status={activity.status} /></td><td className="px-5 py-4"><button onClick={() => setSelected(activity)} className="btn-soft px-3 py-1.5 text-xs">View Details</button></td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <ActivityLogDrawer activity={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
