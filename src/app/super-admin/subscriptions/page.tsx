"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  CreditCard,
  Eye,
  MoreHorizontal,
  PauseCircle,
  XCircle,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import {
  SubscriptionActionModal,
  type SubscriptionAction,
} from "@/components/modals/subscription-action-modal";

import { clinics } from "@/mocks/clinics";
import { subscriptions as initialSubscriptions } from "@/mocks/subscriptions";

type Subscription = (typeof initialSubscriptions)[number];

type PendingAction = {
  action: SubscriptionAction;
  subscription: Subscription;
};

const planOrder = ["Trial", "Basic", "Professional", "Enterprise"];

const monthlyPlanAmount: Record<string, number> = {
  Trial: 0,
  Basic: 12000,
  Professional: 24000,
  Enterprise: 24000,
};

export default function SubscriptionsPage() {
  const router = useRouter();

  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [toast, setToast] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const active = subscriptions.filter((item) => item.status === "Active").length;

  const monthly = subscriptions.reduce((sum, item) => {
    return item.status === "Active" ? sum + item.amount : sum;
  }, 0);

  const summary = [
    ["Active Subscriptions", active],
    ["Monthly Revenue", `Rs. ${monthly.toLocaleString("en-IN")}`],
    ["Annual Revenue", `Rs. ${(monthly * 12).toLocaleString("en-IN")}`],
  ];

  const selectedClinic = pendingAction
    ? clinics.find((item) => item.id === pendingAction.subscription.clinicId)
    : null;

  const openActionModal = (
    action: SubscriptionAction,
    subscription: Subscription
  ) => {
    setOpenMenuId(null);
    setPendingAction({
      action,
      subscription,
    });
  };

  const goToClinicDetails = (clinicId: string) => {
    setOpenMenuId(null);
    router.push(`/super-admin/clinics/${clinicId}`);
  };

  const getChangedPlan = (
    currentPlan: string,
    action: "Upgrade" | "Downgrade"
  ) => {
    const currentIndex = planOrder.indexOf(currentPlan);

    if (currentIndex === -1) return currentPlan;

    if (action === "Upgrade") {
      return planOrder[Math.min(currentIndex + 1, planOrder.length - 1)];
    }

    return planOrder[Math.max(currentIndex - 1, 0)];
  };

  const getAmountByPlan = (plan: string, billingCycle: string) => {
    const monthlyAmount = monthlyPlanAmount[plan] ?? 0;

    if (billingCycle === "Annual") {
      return monthlyAmount * 12;
    }

    return monthlyAmount;
  };

  const handleConfirmAction = () => {
    if (!pendingAction) return;

    const { action, subscription } = pendingAction;

    if (action === "Pause") {
      setSubscriptions((current) =>
        current.map((item) =>
          item.id === subscription.id
            ? {
                ...item,
                status: "Paused",
              }
            : item
        )
      );

      setToast("Subscription paused for this session");
      setPendingAction(null);
      return;
    }

    if (action === "Cancel") {
      setSubscriptions((current) =>
        current.map((item) =>
          item.id === subscription.id
            ? {
                ...item,
                status: "Cancelled",
              }
            : item
        )
      );

      setToast("Subscription cancelled for this session");
      setPendingAction(null);
      return;
    }

    if (action === "Upgrade" || action === "Downgrade") {
      const newPlan = getChangedPlan(subscription.plan, action);

      if (newPlan === subscription.plan) {
        setToast(
          action === "Upgrade"
            ? "This clinic is already on the highest plan"
            : "This clinic is already on the lowest plan"
        );

        setPendingAction(null);
        return;
      }

      setSubscriptions((current) =>
        current.map((item) =>
          item.id === subscription.id
            ? {
                ...item,
                plan: newPlan,
                amount: getAmountByPlan(newPlan, item.billingCycle),
              }
            : item
        )
      );

      setToast(
        action === "Upgrade"
          ? `Subscription upgraded to ${newPlan}`
          : `Subscription downgraded to ${newPlan}`
      );

      setPendingAction(null);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[28px] font-bold">Subscription Management</h1>

        <p className="mt-1 text-sm text-slate-500">
          Static billing prototype for Basic, Professional, Enterprise and Trial
          clinics.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {summary.map(([label, value]) => (
          <article key={label} className="card p-4">
            <div className="w-fit rounded-lg bg-blue-50 p-2 text-blue-700">
              <CreditCard className="h-5 w-5" />
            </div>

            <p className="mt-3 text-sm text-slate-500">{label}</p>

            <p className="mt-1 text-2xl font-bold">{value}</p>
          </article>
        ))}
      </section>

      <div className="card overflow-visible">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Clinic</th>
                <th className="px-5 py-3 font-bold">Plan</th>
                <th className="px-5 py-3 font-bold">Billing Cycle</th>
                <th className="px-5 py-3 font-bold">Start Date</th>
                <th className="px-5 py-3 font-bold">Renewal Date</th>
                <th className="px-5 py-3 font-bold">Amount</th>
                <th className="px-5 py-3 font-bold">Payment Status</th>
                <th className="px-5 py-3 font-bold">Subscription Status</th>
                <th className="px-5 py-3 text-center font-bold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {subscriptions.map((subscription) => {
                const clinic = clinics.find(
                  (item) => item.id === subscription.clinicId
                );

                return (
                  <tr
                    key={subscription.id}
                    className="border-t border-slate-100 align-middle"
                  >
                    <td className="px-5 py-4 font-semibold">
                      {clinic?.name}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={subscription.plan} />
                    </td>

                    <td className="px-5 py-4">
                      {subscription.billingCycle}
                    </td>

                    <td className="px-5 py-4">{subscription.startDate}</td>

                    <td className="px-5 py-4">{subscription.renewalDate}</td>

                    <td className="px-5 py-4">
                      Rs. {subscription.amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={subscription.paymentStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={subscription.status} />
                    </td>

                    <td className="relative px-5 py-4 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((current) =>
                            current === subscription.id
                              ? null
                              : subscription.id
                          )
                        }
                        className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <MoreHorizontal className="h-5 w-5" />
                      </button>

                      {openMenuId === subscription.id && (
                        <>
                          <button
                            type="button"
                            aria-label="Close action menu"
                            onClick={() => setOpenMenuId(null)}
                            className="fixed inset-0 z-10 cursor-default"
                          />

                          <div className="absolute right-5 top-14 z-20 w-44 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 text-left shadow-xl">
                            <button
                              type="button"
                              onClick={() =>
                                goToClinicDetails(subscription.clinicId)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <Eye className="h-4 w-4 text-slate-500" />
                              View
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                openActionModal("Upgrade", subscription)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <ArrowUpCircle className="h-4 w-4 text-slate-500" />
                              Upgrade
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                openActionModal("Downgrade", subscription)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <ArrowDownCircle className="h-4 w-4 text-slate-500" />
                              Downgrade
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                openActionModal("Pause", subscription)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <PauseCircle className="h-4 w-4 text-slate-500" />
                              Pause
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                openActionModal("Cancel", subscription)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                              <XCircle className="h-4 w-4" />
                              Cancel
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <SubscriptionActionModal
        open={pendingAction !== null}
        action={pendingAction?.action ?? null}
        clinicName={selectedClinic?.name ?? "Clinic"}
        plan={pendingAction?.subscription.plan ?? ""}
        billingCycle={pendingAction?.subscription.billingCycle ?? ""}
        amount={pendingAction?.subscription.amount ?? 0}
        paymentStatus={pendingAction?.subscription.paymentStatus ?? ""}
        subscriptionStatus={pendingAction?.subscription.status ?? ""}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmAction}
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}