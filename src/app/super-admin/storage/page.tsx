import { Database } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { StorageUsageCard } from "@/components/super-admin/storage-usage-card";
import { clinics } from "@/mocks/clinics";

export default function StoragePage() {
  const allocated = clinics.reduce((sum, clinic) => sum + clinic.storageLimit, 0);
  const used = clinics.reduce((sum, clinic) => sum + clinic.storageUsed, 0);
  const summary = [["Total Storage Allocated", `${allocated} GB`], ["Total Storage Used", `${used} GB`], ["Available Storage", `${allocated - used} GB`], ["Transcripts Storage", "1.8 TB"], ["Documents Storage", "1.1 TB"], ["Prescriptions Storage", "640 GB"], ["Backup Storage", "830 GB"]];

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">Storage Usage</h1><p className="mt-1 text-sm text-slate-500">Platform-wide and clinic-wise storage monitoring.</p></div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map(([label, value]) => <article key={label} className="card p-4"><div className="rounded-lg bg-blue-50 p-2 text-blue-700 w-fit"><Database className="h-5 w-5" /></div><p className="mt-3 text-sm text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></article>)}
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{clinics.map((clinic) => <StorageUsageCard key={clinic.id} clinic={clinic} />)}</section>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Clinic", "Plan", "Allocated Storage", "Used Storage", "Usage Percentage", "Last Backup", "Storage Status", "Actions"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead>
            <tbody>{clinics.map((clinic, index) => {
              const percent = Math.round((clinic.storageUsed / clinic.storageLimit) * 100);
              const status = percent >= 90 ? "Critical" : percent >= 75 ? "Warning" : "Healthy";
              return <tr key={clinic.id} className="border-t border-slate-100"><td className="px-5 py-4 font-semibold">{clinic.name}</td><td className="px-5 py-4">{clinic.subscriptionPlan}</td><td className="px-5 py-4">{clinic.storageLimit} GB</td><td className="px-5 py-4">{clinic.storageUsed} GB</td><td className="px-5 py-4">{percent}%</td><td className="px-5 py-4">{16 - (index % 3)} Jun 2026</td><td className="px-5 py-4"><StatusBadge status={status} /></td><td className="px-5 py-4"><div className="flex gap-2"><button className="btn-muted px-3 py-1.5 text-xs">View Details</button><button className="btn-muted px-3 py-1.5 text-xs">Increase Limit</button></div></td></tr>;
            })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
