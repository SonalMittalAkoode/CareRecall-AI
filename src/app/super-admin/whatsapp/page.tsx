import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { whatsappClinicActivity, whatsappStats } from "@/mocks/platform-analytics";

export default function WhatsappPage() {
  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">WhatsApp Activity</h1><p className="mt-1 text-sm text-slate-500">Platform-wide WhatsApp delivery and clinic connection monitoring.</p></div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {whatsappStats.map(([label, value]) => <article key={label} className="card p-4"><div className="rounded-lg bg-blue-50 p-2 text-blue-700 w-fit"><MessageCircle className="h-5 w-5" /></div><p className="mt-3 text-sm text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></article>)}
      </section>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Clinic", "Connected Number", "Messages Sent", "Delivered", "Read", "Failed", "Connection Status", "Actions"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead>
            <tbody>{whatsappClinicActivity.map((row) => <tr key={row.clinicId} className="border-t border-slate-100"><td className="px-5 py-4 font-semibold">{row.clinic}</td><td className="px-5 py-4">{row.connectedNumber}</td><td className="px-5 py-4">{row.messagesSent.toLocaleString("en-IN")}</td><td className="px-5 py-4">{row.delivered.toLocaleString("en-IN")}</td><td className="px-5 py-4">{row.read.toLocaleString("en-IN")}</td><td className="px-5 py-4">{row.failed}</td><td className="px-5 py-4"><StatusBadge status={row.connectionStatus} /></td><td className="px-5 py-4"><div className="flex gap-2"><button className="btn-muted px-3 py-1.5 text-xs">View Activity</button><Link href={`/super-admin/clinics/${row.clinicId}`} className="btn-soft px-3 py-1.5 text-xs">View Clinic</Link></div></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
