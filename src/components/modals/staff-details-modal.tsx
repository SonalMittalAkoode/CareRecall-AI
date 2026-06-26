"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  BriefcaseBusiness,
  Clock3,
  Mail,
  Phone,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";

export type StaffRole = "Doctor" | "Receptionist";

type StaffRecord = Record<string, unknown>;

type StaffDetailsModalProps = {
  open: boolean;
  role: StaffRole;
  record: StaffRecord | null;
  onClose: () => void;
};

export function StaffDetailsModal({
  open,
  role,
  record,
  onClose,
}: StaffDetailsModalProps) {
  useEffect(() => {
    if (!open) {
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

  if (
    !open ||
    !record ||
    typeof document === "undefined"
  ) {
    return null;
  }

  const isDoctor = role === "Doctor";

  const name = getValue(
    record,
    isDoctor
      ? ["name", "doctorName", "doctor"]
      : ["name", "receptionistName", "receptionist"]
  );

  const status = getValue(
    record,
    ["status"],
    "Active"
  );

  const details = isDoctor
    ? [
        {
          label: "Speciality",
          value: getValue(record, [
            "specialty",
            "speciality",
            "department",
          ]),
          icon: <Stethoscope className="h-4 w-4" />,
        },
        {
          label: "Experience",
          value: getValue(record, [
            "experience",
            "yearsOfExperience",
          ]),
          icon: (
            <BriefcaseBusiness className="h-4 w-4" />
          ),
        },
        {
          label: "Email",
          value: getValue(record, ["email"]),
          icon: <Mail className="h-4 w-4" />,
        },
        {
          label: "Phone",
          value: getValue(record, [
            "phone",
            "phoneNumber",
            "mobile",
          ]),
          icon: <Phone className="h-4 w-4" />,
        },
        {
          label: "Medical license",
          value: getValue(record, [
            "licenseNumber",
            "medicalLicense",
            "registrationNumber",
          ]),
          icon: <Stethoscope className="h-4 w-4" />,
        },
      ]
    : [
        {
          label: "Role",
          value: getValue(record, [
            "role",
            "desk",
            "department",
          ]),
          icon: <UserRound className="h-4 w-4" />,
        },
        {
          label: "Shift",
          value: getValue(record, [
            "shift",
            "workingHours",
          ]),
          icon: <Clock3 className="h-4 w-4" />,
        },
        {
          label: "Email",
          value: getValue(record, ["email"]),
          icon: <Mail className="h-4 w-4" />,
        },
        {
          label: "Phone",
          value: getValue(record, [
            "phone",
            "phoneNumber",
            "mobile",
          ]),
          icon: <Phone className="h-4 w-4" />,
        },
        {
          label: "Joined on",
          value: getValue(record, [
            "joinedAt",
            "joinDate",
            "createdAt",
          ]),
          icon: (
            <BriefcaseBusiness className="h-4 w-4" />
          ),
        },
      ];

  return createPortal(
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="staff-details-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-5 text-white">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
              {isDoctor ? (
                <Stethoscope className="h-6 w-6" />
              ) : (
                <UserRound className="h-6 w-6" />
              )}
            </div>

            <div>
              <p className="text-sm text-blue-100">
                {role} details
              </p>

              <h2
                id="staff-details-title"
                className="mt-1 text-xl font-bold"
              >
                {name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close staff details"
            className="rounded-lg p-2 transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Account status
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                {role} account
              </p>
            </div>

            <StatusBadge status={status} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2 text-blue-600">
                  {detail.icon}

                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {detail.label}
                  </p>
                </div>

                <p className="mt-2 break-words text-sm font-semibold text-slate-900">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function getValue(
  record: StaffRecord,
  keys: string[],
  fallback = "Not available"
): string {
  for (const key of keys) {
    const value = record[key];

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim()
    ) {
      return String(value);
    }
  }

  return fallback;
}