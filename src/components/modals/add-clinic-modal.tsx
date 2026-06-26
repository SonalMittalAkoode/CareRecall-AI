"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

export type NewClinicData = {
  clinicName: string;
  clinicCode: string;
  adminName: string;
  adminEmail: string;
  phone: string;
  city: string;
  state: string;
  subscriptionPlan: string;
  accountStatus: string;
};

type AddClinicModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (clinic: NewClinicData) => void;
};

const initialForm: NewClinicData = {
  clinicName: "",
  clinicCode: "",
  adminName: "",
  adminEmail: "",
  phone: "",
  city: "",
  state: "",
  subscriptionPlan: "Professional",
  accountStatus: "Trial",
};

export function AddClinicModal({
  open,
  onClose,
  onSubmit,
}: AddClinicModalProps) {
  const [form, setForm] = useState<NewClinicData>(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setForm(initialForm);
      setError("");
      return;
    }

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

  function updateField<K extends keyof NewClinicData>(
    field: K,
    value: NewClinicData[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (error) {
      setError("");
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.clinicName.trim() ||
      !form.adminName.trim() ||
      !form.adminEmail.trim() ||
      !form.phone.trim() ||
      !form.city.trim() ||
      !form.state.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      form.adminEmail
    );

    if (!validEmail) {
      setError("Please enter a valid administrator email address.");
      return;
    }

    onSubmit({
      ...form,
      clinicName: form.clinicName.trim(),
      clinicCode: form.clinicCode.trim(),
      adminName: form.adminName.trim(),
      adminEmail: form.adminEmail.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
    });

    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-clinic-modal-title"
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
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Building2 className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="add-clinic-modal-title"
                className="text-xl font-bold sm:text-2xl"
              >
                Add New Clinic
              </h2>

              <p className="mt-1 text-sm text-blue-50">
                Register a clinic and assign its primary administrator.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-white/20"
            aria-label="Close add clinic modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" />

              <h3 className="font-semibold text-slate-900">
                Clinic information
              </h3>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Clinic name"
                required
                value={form.clinicName}
                placeholder="Example: CarePlus Clinic"
                onChange={(value) =>
                  updateField("clinicName", value)
                }
              />

              <Field
                label="Clinic code"
                value={form.clinicCode}
                placeholder="Example: CPC-001"
                onChange={(value) =>
                  updateField("clinicCode", value)
                }
              />

              <Field
                label="Phone number"
                required
                value={form.phone}
                placeholder="+91 98765 43210"
                icon={<Phone className="h-4 w-4" />}
                onChange={(value) => updateField("phone", value)}
              />

              <Field
                label="City"
                required
                value={form.city}
                placeholder="Gurugram"
                icon={<MapPin className="h-4 w-4" />}
                onChange={(value) => updateField("city", value)}
              />

              <Field
                label="State"
                required
                value={form.state}
                placeholder="Haryana"
                icon={<MapPin className="h-4 w-4" />}
                onChange={(value) => updateField("state", value)}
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
                  updateField("subscriptionPlan", value)
                }
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-blue-600" />

              <h3 className="font-semibold text-slate-900">
                Primary clinic administrator
              </h3>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Administrator name"
                required
                value={form.adminName}
                placeholder="Enter full name"
                icon={<UserRound className="h-4 w-4" />}
                onChange={(value) =>
                  updateField("adminName", value)
                }
              />

              <Field
                label="Administrator email"
                required
                type="email"
                value={form.adminEmail}
                placeholder="admin@clinic.com"
                icon={<Mail className="h-4 w-4" />}
                onChange={(value) =>
                  updateField("adminEmail", value)
                }
              />

              <SelectField
                label="Initial account status"
                value={form.accountStatus}
                options={["Trial", "Active", "Pending Approval"]}
                onChange={(value) =>
                  updateField("accountStatus", value)
                }
              />
            </div>
          </div>

          <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />

            <p className="text-sm leading-6 text-blue-800">
              The clinic administrator can later manage doctors,
              receptionists, patients, appointments and clinic-level
              settings.
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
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
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Add Clinic
          </button>
        </div>
      </form>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  icon?: React.ReactNode;
  onChange: (value: string) => void;
};

function Field({
  label,
  value,
  placeholder,
  required = false,
  type = "text",
  icon,
  onChange,
}: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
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
        onChange={(event) => onChange(event.target.value)}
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