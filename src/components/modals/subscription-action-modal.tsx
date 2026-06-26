"use client";

import {
  ArrowDownCircle,
  ArrowUpCircle,
  PauseCircle,
  X,
  XCircle,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";

export type SubscriptionAction = "Upgrade" | "Downgrade" | "Pause" | "Cancel";

type SubscriptionActionModalProps = {
  open: boolean;
  action: SubscriptionAction | null;
  clinicName: string;
  plan: string;
  billingCycle: string;
  amount: number;
  paymentStatus: string;
  subscriptionStatus: string;
  onClose: () => void;
  onConfirm: () => void;
};

export function SubscriptionActionModal({
  open,
  action,
  clinicName,
  plan,
  billingCycle,
  amount,
  paymentStatus,
  subscriptionStatus,
  onClose,
  onConfirm,
}: SubscriptionActionModalProps) {
  if (!open || !action) return null;

  const isCancel = action === "Cancel";

  const config = {
    Upgrade: {
      title: "Upgrade Subscription",
      description:
        "This will upgrade the clinic subscription plan for this billing cycle.",
      buttonText: "Upgrade Plan",
      icon: ArrowUpCircle,
    },
    Downgrade: {
      title: "Downgrade Subscription",
      description:
        "This will downgrade the clinic subscription plan for this billing cycle.",
      buttonText: "Downgrade Plan",
      icon: ArrowDownCircle,
    },
    Pause: {
      title: "Pause Subscription",
      description:
        "This will pause the subscription temporarily. The clinic status will be marked as paused.",
      buttonText: "Pause Subscription",
      icon: PauseCircle,
    },
    Cancel: {
      title: "Cancel Subscription",
      description:
        "This will cancel the subscription for this clinic. Please confirm before continuing.",
      buttonText: "Cancel Subscription",
      icon: XCircle,
    },
  }[action];

  const Icon = config.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                isCancel
                  ? "bg-red-50 text-red-600"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              <Icon className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                {config.title}
              </h2>

              <p className="mt-1 text-sm leading-5 text-slate-500">
                {config.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Clinic
            </p>

            <h3 className="mt-1 text-lg font-bold text-slate-950">
              {clinicName}
            </h3>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-100 p-4 text-sm">
            <DetailRow label="Current Plan" value={<StatusBadge status={plan} />} />

            <DetailRow label="Billing Cycle" value={billingCycle} />

            <DetailRow
              label="Amount"
              value={`Rs. ${amount.toLocaleString("en-IN")}`}
            />

            <DetailRow
              label="Payment Status"
              value={<StatusBadge status={paymentStatus} />}
            />

            <DetailRow
              label="Subscription Status"
              value={<StatusBadge status={subscriptionStatus} />}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Close
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition ${
              isCancel
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {config.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-slate-500">{label}</span>

      <span className="text-right font-semibold text-slate-900">{value}</span>
    </div>
  );
}