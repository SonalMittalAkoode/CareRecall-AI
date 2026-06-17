"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import { ClinicFilterBar } from "./clinic-filter-bar";

type Row = Record<string, string | number>;

export function GlobalRecordsPage({ title, description, rows, columns, filters, actions = ["View", "View Clinic"], readOnly = false }: { title: string; description: string; rows: Row[]; columns: { key: string; label: string }[]; filters: string[]; actions?: string[]; readOnly?: boolean }) {
  const [search, setSearch] = useState("");
  const [tableRows, setTableRows] = useState(rows);
  const [toast, setToast] = useState("");
  const visibleRows = useMemo(() => tableRows.filter((row) => JSON.stringify(row).toLowerCase().includes(search.toLowerCase())), [tableRows, search]);

  const toggleStatus = (index: number) => {
    setTableRows((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, status: row.status === "Active" ? "Inactive" : "Active" } : row));
    setToast("Status updated in this session");
  };

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>
      <ClinicFilterBar search={search} onSearch={setSearch} extraFilters={filters} />
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>{columns.map((column) => <th key={column.key} className="px-5 py-3 font-bold">{column.label}</th>)}<th className="px-5 py-3 font-bold">Actions</th></tr>
            </thead>
            <tbody>
              {visibleRows.map((row, index) => (
                <tr key={String(row.id ?? index)} className="border-t border-slate-100 align-top">
                  {columns.map((column) => {
                    const value = row[column.key];
                    const statusLike = column.key.toLowerCase().includes("status") || ["availability", "plan"].includes(column.key);
                    return <td key={column.key} className="px-5 py-4">{statusLike ? <StatusBadge status={String(value)} /> : String(value)}</td>;
                  })}
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      {actions.map((action) => {
                        if (action === "View Clinic" && row.clinicId) return <Link key={action} href={`/super-admin/clinics/${row.clinicId}`} className="btn-soft px-3 py-1.5 text-xs">{action}</Link>;
                        if (action.includes("Activate") || action.includes("Deactivate")) return <button key={action} onClick={() => toggleStatus(index)} className="btn-muted px-3 py-1.5 text-xs">{String(row.status) === "Active" ? "Deactivate" : "Activate"}</button>;
                        return <button key={action} onClick={() => setToast(readOnly ? `${action} opened read-only` : `${action} opened`)} className="btn-muted px-3 py-1.5 text-xs">{action}</button>;
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
          <span>Showing {visibleRows.length} records</span>
          <div className="flex gap-2"><button className="btn-muted px-3 py-1.5">Prev</button><button className="btn-muted px-3 py-1.5">Next</button></div>
        </div>
      </div>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
