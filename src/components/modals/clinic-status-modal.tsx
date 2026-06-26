"use client";

import { FormEvent, useEffect, useState } from "react";
import { ShieldAlert, ShieldCheck, X } from "lucide-react";

export type ClinicStatusAction = "suspend" | "activate";

type ClinicStatusModalProps = {
  open: boolean;
  clinicName: string;
  action: ClinicStatusAction;
  onClose: () => void;
  onConfirm: (reason: string) => void;
};

export function ClinicStatusModal({
  open,
  clinicName,
  action,
  onClose,
  onConfirm,
}: ClinicStatusModalProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const isSuspending = action === "suspend";

  useEffect(() => {
    if (!open) {
      setReason("");
      setError("");
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSuspending && !reason.trim()) {
      setError("Please provide a reason for suspending this clinic.");
      return;
    }

    onConfirm(reason.trim());
    setReason("");
    setError("");
    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clinic-status-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div
          className={`flex items-start justify-between px-6 py-5 text-white ${
            isSuspending
              ? "bg-gradient-to-r from-red-600 to-rose-500"
              : "bg-gradient-to-r from-emerald-600 to-teal-500"
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
              {isSuspending ? (
                <ShieldAlert className="h-6 w-6" />
              ) : (
                <ShieldCheck className="h-6 w-6" />
              )}
            </div>

            <div>
              <h2
                id="clinic-status-modal-title"
                className="text-xl font-bold"
              >
                {isSuspending
                  ? "Suspend Clinic"
                  : "Activate Clinic"}
              </h2>

              <p className="mt-1 text-sm text-white/90">
                {isSuspending
                  ? "This clinic will temporarily lose access to the platform."
                  : "This clinic will regain access to the platform."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-white/20"
            aria-label="Close confirmation modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div
            className={`rounded-xl border p-4 ${
              isSuspending
                ? "border-red-100 bg-red-50"
                : "border-emerald-100 bg-emerald-50"
            }`}
          >
            <p className="text-sm text-slate-600">
              You are about to{" "}
              <span className="font-bold text-slate-900">
                {isSuspending ? "suspend" : "activate"}
              </span>{" "}
              the following clinic:
            </p>

            <p className="mt-2 text-lg font-bold text-slate-950">
              {clinicName}
            </p>
          </div>

          {isSuspending ? (
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Reason for suspension
                <span className="ml-1 text-red-500">*</span>
              </span>

              <textarea
                value={reason}
                onChange={(event) => {
                  setReason(event.target.value);

                  if (error) {
                    setError("");
                  }
                }}
                rows={4}
                placeholder="Enter the reason for suspending this clinic..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                This reason can be stored in the clinic activity logs.
              </p>
            </label>
          ) : (
            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm leading-6 text-blue-800">
                After activation, the clinic administrator, doctors and
                receptionists will be able to access the platform again.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className={`rounded-lg px-5 py-2.5 text-sm font-bold text-white transition focus:outline-none focus:ring-2 ${
              isSuspending
                ? "bg-red-600 hover:bg-red-700 focus:ring-red-200"
                : "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-200"
            }`}
          >
            {isSuspending
              ? "Confirm Suspension"
              : "Confirm Activation"}
          </button>
        </div>
      </form>
    </div>
  );
}