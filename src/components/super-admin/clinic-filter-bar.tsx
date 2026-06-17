"use client";

import { Filter, Search } from "lucide-react";
import { clinics } from "@/mocks/clinics";

export function ClinicFilterBar({ search, onSearch, extraFilters = [] }: { search: string; onSearch: (value: string) => void; extraFilters?: string[] }) {
  const cities = Array.from(new Set(clinics.map((clinic) => clinic.city)));

  return (
    <div className="card grid gap-3 p-4 md:grid-cols-[1fr_auto]">
      <label className="relative">
        <span className="sr-only">Search records</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search clinic, user, city, status" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" />
      </label>
      <div className="flex flex-wrap gap-2">
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
          <option>All cities</option>
          {cities.map((city) => <option key={city}>{city}</option>)}
        </select>
        {extraFilters.map((filter) => (
          <select key={filter} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
            <option>{filter}</option>
          </select>
        ))}
        <button className="btn-muted inline-flex items-center gap-2 px-3 py-2 text-sm">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>
    </div>
  );
}
