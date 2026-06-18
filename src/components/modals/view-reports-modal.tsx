"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  Stethoscope,
  UsersRound,
  X,
} from "lucide-react";

interface ViewReportsModalProps {
  open: boolean;
  onClose: () => void;
  onExport?: (reportName: string) => void;
}

type ReportType =
  | "Clinic Overview"
  | "Appointments"
  | "Consultations"
  | "Patient Growth";

interface ReportRow {
  title: string;
  detail: string;
  value: string;
  status: string;
}

const reportRows: Record<ReportType, ReportRow[]> = {
  "Clinic Overview": [
    {
      title: "Total appointments",
      detail: "All appointments during the selected period",
      value: "248",
      status: "Completed",
    },
    {
      title: "Active doctors",
      detail: "Doctors currently available in the clinic",
      value: "12",
      status: "Active",
    },
    {
      title: "New patients",
      detail: "Patients registered during the selected period",
      value: "86",
      status: "Growing",
    },
    {
      title: "Prescriptions shared",
      detail: "Prescriptions delivered through WhatsApp or email",
      value: "194",
      status: "Shared",
    },
  ],

  Appointments: [
    {
      title: "Confirmed appointments",
      detail: "Appointments confirmed by patients",
      value: "184",
      status: "Confirmed",
    },
    {
      title: "Completed appointments",
      detail: "Consultations completed successfully",
      value: "163",
      status: "Completed",
    },
    {
      title: "Cancelled appointments",
      detail: "Appointments cancelled during the period",
      value: "18",
      status: "Cancelled",
    },
    {
      title: "Waiting patients",
      detail: "Patients currently in the waiting queue",
      value: "12",
      status: "Waiting",
    },
  ],

  Consultations: [
    {
      title: "Completed consultations",
      detail: "Consultations completed by all doctors",
      value: "163",
      status: "Completed",
    },
    {
      title: "Pending summaries",
      detail: "Consultation summaries awaiting approval",
      value: "6",
      status: "Pending",
    },
    {
      title: "Approved summaries",
      detail: "Summaries reviewed and approved",
      value: "151",
      status: "Approved",
    },
    {
      title: "Follow-ups scheduled",
      detail: "New follow-up appointments created",
      value: "72",
      status: "Scheduled",
    },
  ],

  "Patient Growth": [
    {
      title: "New patients",
      detail: "Patients registered during the selected period",
      value: "86",
      status: "Growing",
    },
    {
      title: "Returning patients",
      detail: "Patients who visited the clinic again",
      value: "119",
      status: "Active",
    },
    {
      title: "WhatsApp registrations",
      detail: "Patients registered through WhatsApp",
      value: "42",
      status: "Connected",
    },
    {
      title: "Walk-in registrations",
      detail: "Patients registered at reception",
      value: "44",
      status: "Registered",
    },
  ],
};

const statusClass: Record<string, string> = {
  Active: "bg-green-50 text-green-700",
  Approved: "bg-green-50 text-green-700",
  Completed: "bg-green-50 text-green-700",
  Connected: "bg-green-50 text-green-700",
  Shared: "bg-green-50 text-green-700",
  Confirmed: "bg-blue-50 text-blue-700",
  Scheduled: "bg-blue-50 text-blue-700",
  Registered: "bg-blue-50 text-blue-700",
  Growing: "bg-cyan-50 text-cyan-700",
  Waiting: "bg-amber-50 text-amber-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-red-50 text-red-700",
};

export function ViewReportsModal({
  open,
  onClose,
  onExport,
}: ViewReportsModalProps) {
  const [reportType, setReportType] =
    useState<ReportType>("Clinic Overview");

  const [startDate, setStartDate] = useState("2026-06-01");
  const [endDate, setEndDate] = useState("2026-06-30");

  const rows = useMemo(
    () => reportRows[reportType],
    [reportType]
  );

  if (!open) {
    return null;
  }

  const exportReport = () => {
    const csvRows = [
      ["Report", reportType],
      ["Start Date", startDate],
      ["End Date", endDate],
      [],
      ["Metric", "Description", "Value", "Status"],
      ...rows.map((row) => [
        row.title,
        row.detail,
        row.value,
        row.status,
      ]),
    ];

    const csvContent = csvRows
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `${reportType
      .toLowerCase()
      .replaceAll(" ", "-")}-report.csv`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
    onExport?.(reportType);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <BarChart3 className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Clinic Reports
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Review clinic performance and export report data.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reports modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          <div className="grid gap-3 md:grid-cols-3">
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Report type
              </span>

              <select
                value={reportType}
                onChange={(event) =>
                  setReportType(event.target.value as ReportType)
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Clinic Overview">
                  Clinic Overview
                </option>
                <option value="Appointments">Appointments</option>
                <option value="Consultations">Consultations</option>
                <option value="Patient Growth">Patient Growth</option>
              </select>
            </label>

            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Start date
              </span>

              <input
                type="date"
                value={startDate}
                onChange={(event) =>
                  setStartDate(event.target.value)
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                End date
              </span>

              <input
                type="date"
                value={endDate}
                onChange={(event) =>
                  setEndDate(event.target.value)
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <ReportCard
              label="Appointments"
              value="248"
              icon={<CalendarDays className="h-5 w-5" />}
            />

            <ReportCard
              label="Patients"
              value="3,284"
              icon={<UsersRound className="h-5 w-5" />}
            />

            <ReportCard
              label="Consultations"
              value="163"
              icon={<Stethoscope className="h-5 w-5" />}
            />

            <ReportCard
              label="Completion rate"
              value="92%"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4">
              <div>
                <h3 className="font-semibold text-slate-950">
                  {reportType}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {startDate} to {endDate}
                </p>
              </div>

              <FileText className="h-5 w-5 text-slate-400" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-white text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Metric</th>
                    <th className="px-5 py-3">Description</th>
                    <th className="px-5 py-3">Value</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.title}
                      className="border-t border-slate-100"
                    >
                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {row.title}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {row.detail}
                      </td>

                      <td className="px-5 py-4 text-lg font-bold text-slate-950">
                        {row.value}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                            statusClass[row.status] ??
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-muted px-4 py-2 text-sm"
          >
            Close
          </button>

          <button
            type="button"
            onClick={exportReport}
            className="btn-primary inline-flex items-center gap-2 px-5 py-2 text-sm"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}

function ReportCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase text-slate-400">
          {label}
        </p>

        <span className="text-blue-700">{icon}</span>
-s      </div>

      <p className="mt-3 text-2xl font-bold text-slate-950">
        {value}
      </p>
    </div>
  );
}