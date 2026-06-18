"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

import {
  appointments,
  consultations,
  doctors,
  patients,
  receptionists,
} from "@/mocks/clinic";

import { PageTools } from "./page-tools";
import { StatusBadge } from "./status-badge";
import { Toast } from "./toast";

const datasets = {
  appointments,
  consultations,
  doctors,
  patients,
  receptionists,
};

type DatasetName = keyof typeof datasets;

interface ListingPageProps {
  title: string;
  description: string;
  dataset?: DatasetName;
  medical?: boolean;
}

export function ListingPage({
  title,
  description,
  dataset = "appointments",
  medical = true,
}: ListingPageProps) {
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const rows = useMemo(() => {
    return datasets[dataset].filter((row) =>
      JSON.stringify(row).toLowerCase().includes(search.toLowerCase())
    );
  }, [dataset, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[28px] font-bold">{title}</h1>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <PageTools
        search={search}
        onSearch={setSearch}
      />

      <div className="grid">
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Detail</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((row, index) => (
                  <Row
                    key={index}
                    row={row as Record<string, unknown>}
                    medical={medical}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
            <span>Showing {rows.length} records</span>

            <div className="flex gap-2">
              <button
                type="button"
                className="btn-muted px-3 py-1.5"
              >
                Prev
              </button>

              <button
                type="button"
                className="btn-muted px-3 py-1.5"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast}
          onClose={() => setToast("")}
        />
      )}
    </div>
  );
}

function Row({
  row,
  medical,
}: {
  row: Record<string, unknown>;
  medical: boolean;
}) {
  const name = String(
    row.name ??
      row.patient ??
      row.doctor ??
      "Clinic record"
  );

  const detail = medical
    ? String(
        row.condition ??
          row.specialty ??
          row.type ??
          row.date ??
          row.shift ??
          "Static record"
      )
    : String(
        row.city ??
          row.source ??
          row.desk ??
          "Front desk record"
      );

  const status = String(
    row.status ??
      row.summaryStatus ??
      row.prescriptionStatus ??
      "Scheduled"
  );

  return (
    <tr className="border-t border-slate-100">
      <td className="px-5 py-4 font-semibold">
        {name}
      </td>

      <td className="px-5 py-4 text-slate-600">
        {detail}
      </td>

      <td className="px-5 py-4">
        <StatusBadge status={status} />
      </td>

      <td className="px-5 py-4">
        <Link
          href="patients\patient-001" 
          className="btn-muted inline-flex items-center gap-2 px-3 py-1.5 text-xs"
        >
          <MoreHorizontal className="h-4 w-4" />
          View
        </Link>
      </td>
    </tr>
  );
}