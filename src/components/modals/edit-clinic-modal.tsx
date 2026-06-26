"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Building2,
  Database,
  MapPin,
  Save,
  UserRound,
  X,
} from "lucide-react";

import { Clinic } from "@/types/clinic";

export type EditClinicFormData = {
  name: string;
  type: string;
  city: string;
  state: string;
  adminName: string;
  subscriptionPlan: string;
  storageLimit: number;
};

type EditClinicModalProps = {
  open: boolean;
  clinic: Clinic | null;
  onClose: () => void;
  onSave: (data: EditClinicFormData) => void;
};

const initialForm: EditClinicFormData = {
  name: "",
  type: "",
  city: "",
  state: "",
  adminName: "",
  subscriptionPlan: "Professional",
  storageLimit: 500,
};

export function EditClinicModal({
  open,
  clinic,
  onClose,
  onSave,
}: EditClinicModalProps) {
  const [form, setForm] =
    useState<EditClinicFormData>(initialForm);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !clinic) {
      return;
    }

    setForm({
      name: clinic.name,
      type: clinic.type,
      city: clinic.city,
      state: clinic.state,
      adminName: clinic.adminName,
      subscriptionPlan: clinic.subscriptionPlan,
      storageLimit: clinic.storageLimit,
    });

    setError("");
  }, [open, clinic]);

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

  const updateField = <K extends keyof EditClinicFormData>(
    field: K,
    value: EditClinicFormData[K]
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.type.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.adminName.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      Number.isNaN(form.storageLimit) ||
      form.storageLimit <= 0
    ) {
      setError(
        "Storage limit must be greater than zero."
      );
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      type: form.type.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      adminName: form.adminName.trim(),
    });
  };

  if (!open || !clinic) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-clinic-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-5 text-white">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <Building2 className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="edit-clinic-modal-title"
                className="text-xl font-bold sm:text-2xl"
              >
                Edit Clinic
              </h2>

              <p className="mt-1 text-sm text-blue-50">
                Update clinic information and subscription
                details.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-white/20"
            aria-label="Close edit clinic modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
              Clinic ID
            </p>

            <p className="mt-1 font-bold text-blue-950">
              {clinic.id}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" />

              <h3 className="font-semibold text-slate-900">
                Clinic information
              </h3>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Clinic name"
                required
                value={form.name}
                placeholder="Enter clinic name"
                onChange={(value) =>
                  updateField("name", value)
                }
              />

              <FormField
                label="Clinic type"
                required
                value={form.type}
                placeholder="Multispeciality Clinic"
                onChange={(value) =>
                  updateField("type", value)
                }
              />

              <FormField
                label="City"
                required
                value={form.city}
                placeholder="Gurugram"
                icon={<MapPin className="h-4 w-4" />}
                onChange={(value) =>
                  updateField("city", value)
                }
              />

              <FormField
                label="State"
                required
                value={form.state}
                placeholder="Haryana"
                icon={<MapPin className="h-4 w-4" />}
                onChange={(value) =>
                  updateField("state", value)
                }
              />
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-blue-600" />

              <h3 className="font-semibold text-slate-900">
                Administration
              </h3>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Clinic administrator"
                required
                value={form.adminName}
                placeholder="Enter administrator name"
                icon={<UserRound className="h-4 w-4" />}
                onChange={(value) =>
                  updateField("adminName", value)
                }
              />

              <SelectField
                label="Subscription plan"
                value={form.subscriptionPlan}
                options={[
                  "Starter",
                  "Professional",
                  "Enterprise",
                ]}
                onChange={(value) =>
                  updateField(
                    "subscriptionPlan",
                    value
                  )
                }
              />
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />

              <h3 className="font-semibold text-slate-900">
                Storage configuration
              </h3>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <NumberField
                label="Storage limit"
                value={form.storageLimit}
                suffix="GB"
                onChange={(value) =>
                  updateField("storageLimit", value)
                }
              />

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">
                  Current storage usage
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-950">
                  {clinic.storageUsed} GB
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  The storage already used by the clinic
                  cannot be reduced.
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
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
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

type FormFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  required?: boolean;
  icon?: React.ReactNode;
  onChange: (value: string) => void;
};

function FormField({
  label,
  value,
  placeholder,
  required = false,
  icon,
  onChange,
}: FormFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </span>

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}

        <input
          type="text"
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={`w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            icon ? "pl-10" : "pl-3"
          }`}
        />
      </div>
    </label>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function SelectField({
  label,
  value,
  options,
  onChange,
}: SelectFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

type NumberFieldProps = {
  label: string;
  value: number;
  suffix: string;
  onChange: (value: number) => void;
};

function NumberField({
  label,
  value,
  suffix,
  onChange,
}: NumberFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>

      <div className="relative">
        <input
          type="number"
          min={1}
          value={value}
          onChange={(event) =>
            onChange(Number(event.target.value))
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 pr-14 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
          {suffix}
        </span>
      </div>
    </label>
  );
}