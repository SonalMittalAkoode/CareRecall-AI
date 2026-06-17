import { CreditCard } from "lucide-react";
import { clinics } from "@/mocks/clinics";
import { subscriptions } from "@/mocks/subscriptions";

export function SubscriptionOverview() {
  const plans = ["Basic", "Professional", "Enterprise", "Trial"].map((plan) => ({
    plan,
    count: clinics.filter((clinic) => clinic.subscriptionPlan === plan).length,
  }));
  const mrr = subscriptions.filter((subscription) => subscription.status === "Active").reduce((sum, subscription) => sum + subscription.amount, 0);

  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700"><CreditCard className="h-5 w-5" /></div>
        <div><h2 className="text-xl font-semibold">Subscription overview</h2><p className="text-sm text-slate-500">MRR Rs. {mrr.toLocaleString("en-IN")}</p></div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {plans.map((item) => (
          <div key={item.plan} className="rounded-lg bg-slate-50 p-3">
            <p className="text-sm text-slate-500">{item.plan} clinics</p>
            <p className="mt-1 text-2xl font-bold">{item.count}</p>
          </div>
        ))}
        <div className="rounded-lg bg-amber-50 p-3 text-amber-800"><p className="text-sm">Expiring soon</p><p className="mt-1 text-2xl font-bold">5</p></div>
        <div className="rounded-lg bg-green-50 p-3 text-green-800"><p className="text-sm">Monthly recurring revenue</p><p className="mt-1 text-2xl font-bold">Rs. {mrr.toLocaleString("en-IN")}</p></div>
      </div>
    </div>
  );
}
