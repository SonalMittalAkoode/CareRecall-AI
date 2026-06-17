"use client";

import { Filter, Plus, Search } from "lucide-react";

export function PageTools({ search, onSearch, onAdd }: { search: string; onSearch: (value: string) => void; onAdd?: () => void }) {
  return (
    <div className="card flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
      <label className="relative flex-1">
        <span className="sr-only">Search records</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search by patient, doctor, status or phone" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" />
      </label>
      <div className="flex gap-2">
        <button className="btn-muted flex items-center gap-2 px-3 py-2 text-sm">
          <Filter className="h-4 w-4" />
          Filters
        </button>
        <button onClick={onAdd} className="btn-primary flex items-center gap-2 px-3 py-2 text-sm">
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>
    </div>
  );
}
