"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Building2,
  CalendarDays,
  CheckCircle2,
  Download,
  FileBarChart,
  MessageCircle,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

export type PlatformReportPeriod =
  | "Last 7 days"
  | "This month"
  | "Last 3 months"
  | "This year";

type ViewPlatformReportsModalProps = {
  open: boolean;
  onClose: () => void;
  onExport?: (period: PlatformReportPeriod) => void;
};

const summaryCards = [
  {
    label: "Total clinics",
    value: "48",
    change: "+12% from last month",
    icon: Building2,
  },
  {
    label: "Total doctors",
    value: "316",
    change: "+34 this month",
    icon: Stethoscope,
  },
  {
    label: "Total patients",
    value: "28,450",
    change: "+2,410 this month",
    icon: Users,
  },
  {
    label: "Consultations",
    value: "12,840",
    change: "+18% month over month",
    icon: CheckCircle2,
  },
];

const operationalRows = [
  {
    label: "Appointment completion rate",
    value: "89.4%",
    progress: 89.4,
  },
  {
    label: "WhatsApp delivery rate",
    value: "98.2%",
    progress: 98.2,
  },
  {
    label: "Active clinic rate",
    value: "87.5%",
    progress: 87.5,
  },
  {
    label: "Platform uptime",
    value: "99.9%",
    progress: 99.9,
  },
];

const clinicPerformance = [
  {
    clinic: "CarePlus Multispeciality",
    appointments: "1,284",
    consultations: "1,108",
    performance: "Excellent",
  },
  {
    clinic: "Medistar Clinic",
    appointments: "1,042",
    consultations: "896",
    performance: "Excellent",
  },
  {
    clinic: "HealthFirst Centre",
    appointments: "872",
    consultations: "741",
    performance: "Good",
  },
  {
    clinic: "City Care Clinic",
    appointments: "694",
    consultations: "562",
    performance: "Good",
  },
];

export function ViewPlatformReportsModal({
  open,
  onClose,
  onExport,
}: ViewPlatformReportsModalProps) {
  const [period, setPeriod] =
    useState<PlatformReportPeriod>("This month");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="platform-reports-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex flex-col gap-4 bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <FileBarChart className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="platform-reports-modal-title"
                className="text-xl font-bold sm:text-2xl"
              >
                Platform Reports
              </h2>

              <p className="mt-1 text-sm text-blue-50">
                Review clinic growth, operational performance and
                platform-wide activity.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={(event) =>
                setPeriod(
                  event.target.value as PlatformReportPeriod
                )
              }
              className="rounded-lg border border-white/30 bg-white px-3 py-2 text-sm font-semibold text-blue-700 outline-none"
            >
              <option>Last 7 days</option>
              <option>This month</option>
              <option>Last 3 months</option>
              <option>This year</option>
            </select>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 transition hover:bg-white/20"
              aria-label="Close platform reports"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {item.label}
                      </p>

                      <p className="mt-2 text-3xl font-bold text-slate-950">
                        {item.value}
                      </p>
                    </div>

                    <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-blue-600">
                    {item.change}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-600" />

                <h3 className="text-lg font-semibold text-slate-950">
                  Operational performance
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                {operationalRows.map((row) => (
                  <ProgressRow
                    key={row.label}
                    label={row.label}
                    value={row.value}
                    progress={row.progress}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    Clinic performance
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Top clinics based on completed consultations.
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {period}
                </span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[580px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="rounded-l-lg px-4 py-3">
                        Clinic
                      </th>
                      <th className="px-4 py-3">Appointments</th>
                      <th className="px-4 py-3">
                        Consultations
                      </th>
                      <th className="rounded-r-lg px-4 py-3">
                        Performance
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {clinicPerformance.map((row) => (
                      <tr
                        key={row.clinic}
                        className="border-b border-slate-100 last:border-b-0"
                      >
                        <td className="px-4 py-4 font-semibold text-slate-900">
                          {row.clinic}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {row.appointments}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {row.consultations}
                        </td>

                        <td className="px-4 py-4">
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                            {row.performance}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <SignalCard
              icon={<MessageCircle className="h-5 w-5" />}
              title="WhatsApp messages"
              value="86,420"
              description="98.2% successfully delivered"
            />

            <SignalCard
              icon={<CalendarDays className="h-5 w-5" />}
              title="Appointments"
              value="18,240"
              description="684 appointments today"
            />

            <SignalCard
              icon={<Users className="h-5 w-5" />}
              title="New registrations"
              value="2,410"
              description="Patients added this month"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Report period:{" "}
            <span className="font-semibold text-slate-700">
              {period}
            </span>
          </p>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => onExport?.(period)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressRow({
  label,
  value,
  progress,
}: {
  label: string;
  value: string;
  progress: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-600">
          {label}
        </p>

        <p className="text-sm font-bold text-slate-900">
          {value}
        </p>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{
            width: `${Math.min(progress, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

function SignalCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-white p-2 text-blue-700 shadow-sm">
          {icon}
        </div>

        <p className="font-semibold text-slate-800">
          {title}
        </p>
      </div>

      <p className="mt-4 text-2xl font-bold text-slate-950">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}