"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Clock3,
  Search,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";

export type WaitingQueueAppointment = {
  id?: string;
  time: string;
  patient: string;
  doctor?: string;
  type: string;
  source?: string;
  status: string;
};

type WaitingQueueModalProps = {
  open: boolean;
  appointments: WaitingQueueAppointment[];
  onClose: () => void;
  onStartConsultation?: (
    appointment: WaitingQueueAppointment,
    index: number
  ) => void;
};

export function WaitingQueueModal({
  open,
  appointments,
  onClose,
  onStartConsultation,
}: WaitingQueueModalProps) {
  const [search, setSearch] = useState("");

  const filteredAppointments = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return appointments;
    }

    return appointments.filter((appointment) =>
      [
        appointment.patient,
        appointment.time,
        appointment.type,
        appointment.status,
        appointment.doctor,
      ]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(query))
    );
  }, [appointments, search]);

  useEffect(() => {
    if (!open) return;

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

  useEffect(() => {
    if (!open) {
      setSearch("");
    }
  }, [open]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waiting-queue-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-5 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Users className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="waiting-queue-title"
                className="text-xl font-bold sm:text-2xl"
              >
                Waiting Patient Queue
              </h2>

              <p className="mt-1 text-sm text-blue-50">
                Review patients who are ready for consultation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white transition hover:bg-white/20"
            aria-label="Close waiting queue"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Queue overview */}
        <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Patients currently waiting
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {appointments.length}
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* Queue list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filteredAppointments.length > 0 ? (
            <div className="space-y-3">
              {filteredAppointments.map((appointment, index) => (
                <div
                  key={`${appointment.patient}-${appointment.time}-${index}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                        {index + 1}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-base font-bold text-slate-900">
                            {appointment.patient}
                          </h3>

                          <StatusBadge status={appointment.status} />
                        </div>

                        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Clock3 className="h-4 w-4 text-blue-600" />
                            {appointment.time}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <Stethoscope className="h-4 w-4 text-blue-600" />
                            {appointment.type}
                          </span>

                          {appointment.source && (
                            <span>
                              Source:{" "}
                              <span className="font-medium text-slate-700">
                                {appointment.source}
                              </span>
                            </span>
                          )}
                        </div>

                        {appointment.doctor && (
                          <p className="mt-2 text-sm text-slate-500">
                            Assigned to{" "}
                            <span className="font-semibold text-slate-700">
                              {appointment.doctor}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    <a
            href="/doctor/consultations/consultation-001"
            className="btn-primary mt-4 inline-flex px-4 py-2 text-sm"
          >
            Start consultation
          </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                <Users className="h-7 w-7 text-blue-600" />
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                No waiting patients found
              </h3>

              <p className="mt-1 max-w-sm text-sm text-slate-500">
                {search
                  ? "Try searching with a different patient name."
                  : "There are currently no patients in the waiting queue."}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          <p className="hidden text-sm text-slate-500 sm:block">
            Showing waiting and arrived patients.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}