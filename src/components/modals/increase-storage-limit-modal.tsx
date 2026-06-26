"use client";

import { useState } from "react";
import { Database, X } from "lucide-react";

type IncreaseStorageLimitModalProps = {
  open: boolean;
  clinicName: string;
  currentLimit: number;
  usedStorage: number;
  onClose: () => void;
  onConfirm: (increaseBy: number) => void;
};

export function IncreaseStorageLimitModal({
  open,
  clinicName,
  currentLimit,
  usedStorage,
  onClose,
  onConfirm,
}: IncreaseStorageLimitModalProps) {
  const [increaseBy, setIncreaseBy] = useState("100");

  if (!open) return null;

  const increaseValue = Number(increaseBy);
  const newLimit = currentLimit + (Number.isNaN(increaseValue) ? 0 : increaseValue);

  const handleConfirm = () => {
    if (!increaseValue || increaseValue <= 0) return;

    onConfirm(increaseValue);
    setIncreaseBy("100");
  };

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
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Database className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Increase Storage Limit
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Add more storage capacity for this clinic.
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

        <div className="space-y-5 px-6 py-5">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Clinic
            </p>

            <h3 className="mt-1 text-lg font-bold text-slate-950">
              {clinicName}
            </h3>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-100 p-4 text-sm">
            <DetailRow label="Current Limit" value={`${currentLimit} GB`} />
            <DetailRow label="Used Storage" value={`${usedStorage} GB`} />
            <DetailRow label="New Limit" value={`${newLimit} GB`} />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Increase By
            </label>

            <div className="mt-2 flex items-center gap-2">
              <input
                type="number"
                min="1"
                value={increaseBy}
                onChange={(event) => setIncreaseBy(event.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter storage in GB"
              />

              <span className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600">
                GB
              </span>
            </div>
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
            onClick={handleConfirm}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Increase Limit
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}