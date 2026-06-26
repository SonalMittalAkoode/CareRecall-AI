"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Building2,
  CreditCard,
  Database,
  Filter,
  MapPin,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";

import { Clinic } from "@/types/clinic";

export type ClinicFilters = {
  city: string;
  state: string;
  plan: string;
  status: string;
  whatsappStatus: string;
  storageStatus: string;
};

export const EMPTY_CLINIC_FILTERS: ClinicFilters = {
  city: "",
  state: "",
  plan: "",
  status: "",
  whatsappStatus: "",
  storageStatus: "",
};

type ClinicFiltersModalProps = {
  open: boolean;
  clinics: Clinic[];
  filters: ClinicFilters;
  onClose: () => void;
  onApply: (filters: ClinicFilters) => void;
};

export function ClinicFiltersModal({
  open,
  clinics,
  filters,
  onClose,
  onApply,
}: ClinicFiltersModalProps) {
  const [draftFilters, setDraftFilters] =
    useState<ClinicFilters>(filters);

  const cities = useMemo(
    () => getUniqueValues(clinics.map((clinic) => clinic.city)),
    [clinics]
  );

  const states = useMemo(
    () => getUniqueValues(clinics.map((clinic) => clinic.state)),
    [clinics]
  );

  const plans = useMemo(
    () =>
      getUniqueValues(
        clinics.map((clinic) =>
          String(clinic.subscriptionPlan)
        )
      ),
    [clinics]
  );

  const statuses = useMemo(
    () =>
      getUniqueValues(
        clinics.map((clinic) => String(clinic.status))
      ),
    [clinics]
  );

  const whatsappStatuses = useMemo(() => {
    const values = clinics.map(getClinicWhatsappStatus);

    return getUniqueValues([
      "Connected",
      "Disconnected",
      "Pending",
      "Not configured",
      ...values,
    ]);
  }, [clinics]);

  useEffect(() => {
    if (open) {
      setDraftFilters(filters);
    }
  }, [open, filters]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open, onClose]);

  const updateFilter = <
    K extends keyof ClinicFilters,
  >(
    field: K,
    value: ClinicFilters[K]
  ) => {
    setDraftFilters((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleApplyFilters = () => {
    onApply(draftFilters);
    onClose();
  };

  const handleResetFilters = () => {
    setDraftFilters(EMPTY_CLINIC_FILTERS);
    onApply(EMPTY_CLINIC_FILTERS);
    onClose();
  };

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clinic-filters-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-5 text-white">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <Filter className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="clinic-filters-title"
                className="text-xl font-bold sm:text-2xl"
              >
                Filter Clinics
              </h2>

              <p className="mt-1 text-sm text-blue-50">
                Narrow the clinic directory using
                location, plan, status and usage filters.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close clinic filters"
            className="rounded-lg p-2 transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <FilterSelect
              label="City"
              icon={<Building2 className="h-4 w-4" />}
              value={draftFilters.city}
              placeholder="All cities"
              options={cities}
              onChange={(value) =>
                updateFilter("city", value)
              }
            />

            <FilterSelect
              label="State"
              icon={<MapPin className="h-4 w-4" />}
              value={draftFilters.state}
              placeholder="All states"
              options={states}
              onChange={(value) =>
                updateFilter("state", value)
              }
            />

            <FilterSelect
              label="Subscription plan"
              icon={<CreditCard className="h-4 w-4" />}
              value={draftFilters.plan}
              placeholder="All plans"
              options={plans}
              onChange={(value) =>
                updateFilter("plan", value)
              }
            />

            <FilterSelect
              label="Clinic status"
              icon={<ShieldCheck className="h-4 w-4" />}
              value={draftFilters.status}
              placeholder="All statuses"
              options={statuses}
              onChange={(value) =>
                updateFilter("status", value)
              }
            />

            <FilterSelect
              label="WhatsApp status"
              icon={
                <MessageCircle className="h-4 w-4" />
              }
              value={draftFilters.whatsappStatus}
              placeholder="All WhatsApp statuses"
              options={whatsappStatuses}
              onChange={(value) =>
                updateFilter(
                  "whatsappStatus",
                  value
                )
              }
            />

            <FilterSelect
              label="Storage status"
              icon={<Database className="h-4 w-4" />}
              value={draftFilters.storageStatus}
              placeholder="All storage statuses"
              options={[
                "Normal",
                "Near limit",
                "Limit reached",
              ]}
              onChange={(value) =>
                updateFilter(
                  "storageStatus",
                  value
                )
              }
            />
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-sm leading-6 text-blue-800">
              Multiple filters work together. For
              example, you can display active
              Professional clinics from a particular
              state that are near their storage limit.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Filters
          </button>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleApplyFilters}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <Filter className="h-4 w-4" />
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

type FilterSelectProps = {
  label: string;
  icon: React.ReactNode;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterSelect({
  label,
  icon,
  value,
  placeholder,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <span className="text-blue-600">
          {icon}
        </span>

        {label}
      </span>

      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function getUniqueValues(values: string[]) {
  return Array.from(
    new Set(
      values
        .map((value) => value.trim())
        .filter(Boolean)
    )
  ).sort((first, second) =>
    first.localeCompare(second)
  );
}

function getClinicWhatsappStatus(
  clinic: Clinic
) {
  const clinicData =
    clinic as unknown as Record<string, unknown>;

  return String(
    clinicData.whatsappStatus ??
      clinicData.whatsAppStatus ??
      clinicData.whatsappConnectionStatus ??
      "Not configured"
  );
}