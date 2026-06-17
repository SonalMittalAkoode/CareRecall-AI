"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import { clinics } from "@/mocks/clinics";
import { subscriptions as initialSubscriptions } from "@/mocks/subscriptions";

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [toast, setToast] = useState("");
  const active = subscriptions.filter((item) => item.status === "Active").length;
  const monthly = subscriptions.reduce((sum, item) => item.status === "Active" ? sum + item.amount : sum, 0);
  const summary = [["Active Subscriptions", active], ["Trial Clinics", subscriptions.filter((item) => item.status === "Trial").length], ["Expiring Soon", 5], ["Monthly Revenue", `Rs. ${monthly.toLocaleString("en-IN")}`], ["Annual Revenue", `Rs. ${(monthly * 12).toLocaleString("en-IN")}`], ["Failed Payments", subscriptions.filter((item) => item.paymentStatus === "Failed").length]];

  const act = (id: string, status: "Active" | "Paused" | "Cancelled") => {
    setSubscriptions((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    setToast(`Subscription marked ${status.toLowerCase()} for this session`);
  };

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">Subscription Management</h1><p className="mt-1 text-sm text-slate-500">Static billing prototype for Basic, Professional, Enterprise and Trial clinics.</p></div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {summary.map(([label, value]) => <article key={label} className="card p-4"><div className="rounded-lg bg-blue-50 p-2 text-blue-700 w-fit"><CreditCard className="h-5 w-5" /></div><p className="mt-3 text-sm text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></article>)}
      </section>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Clinic", "Plan", "Billing Cycle", "Start Date", "Renewal Date", "Amount", "Payment Status", "Subscription Status", "Actions"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead>
            <tbody>{subscriptions.map((subscription) => {
              const clinic = clinics.find((item) => item.id === subscription.clinicId);
              return <tr key={subscription.id} className="border-t border-slate-100"><td className="px-5 py-4 font-semibold">{clinic?.name}</td><td className="px-5 py-4"><StatusBadge status={subscription.plan} /></td><td className="px-5 py-4">{subscription.billingCycle}</td><td className="px-5 py-4">{subscription.startDate}</td><td className="px-5 py-4">{subscription.renewalDate}</td><td className="px-5 py-4">Rs. {subscription.amount.toLocaleString("en-IN")}</td><td className="px-5 py-4"><StatusBadge status={subscription.paymentStatus} /></td><td className="px-5 py-4"><StatusBadge status={subscription.status} /></td><td className="px-5 py-4"><div className="flex flex-wrap gap-2">{["View", "Upgrade", "Downgrade"].map((action) => <button key={action} onClick={() => setToast(`${action} confirmation opened`)} className="btn-muted px-3 py-1.5 text-xs">{action}</button>)}<button onClick={() => act(subscription.id, "Paused")} className="btn-muted px-3 py-1.5 text-xs">Pause</button><button onClick={() => act(subscription.id, "Cancelled")} className="btn-muted px-3 py-1.5 text-xs">Cancel</button></div></td></tr>;
            })}</tbody>
          </table>
        </div>
      </div>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
