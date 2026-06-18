"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  Hash,
  Mail,
  MapPin,
  Phone,
  UserRoundPlus,
  X,
} from "lucide-react";

export interface AddReceptionistFormData {
  fullName: string;
  employeeId: string;
  email: string;
  phone: string;
  shift: string;
  desk: string;
  joiningDate: string;
  address: string;
}

interface AddReceptionistModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (receptionist: AddReceptionistFormData) => void;
}

const initialFormData: AddReceptionistFormData = {
  fullName: "",
  employeeId: "",
  email: "",
  phone: "",
  shift: "Morning Shift",
  desk: "",
  joiningDate: "",
  address: "",
};

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export function AddReceptionistModal({
  open,
  onClose,
  onAdd,
}: AddReceptionistModalProps) {
  const [formData, setFormData] =
    useState<AddReceptionistFormData>(initialFormData);

  if (!open) {
    return null;
  }

  const updateField = (
    field: keyof AddReceptionistFormData,
    value: string
  ) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const closeModal = () => {
    setFormData(initialFormData);
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onAdd(formData);
    setFormData(initialFormData);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <UserRoundPlus className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Add Receptionist
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Create a receptionist account and assign their shift
                and desk.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close add receptionist modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                label="Full name"
                icon={<UserRoundPlus className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  placeholder="Enter receptionist name"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Employee ID"
                icon={<Hash className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.employeeId}
                  onChange={(event) =>
                    updateField("employeeId", event.target.value)
                  }
                  placeholder="REC-001"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Email address"
                icon={<Mail className="h-4 w-4" />}
              >
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  placeholder="receptionist@clinic.com"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Phone number"
                icon={<Phone className="h-4 w-4" />}
              >
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Shift"
                icon={<BriefcaseBusiness className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.shift}
                  onChange={(event) =>
                    updateField("shift", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Morning Shift">
                    Morning Shift
                  </option>
                  <option value="Evening Shift">
                    Evening Shift
                  </option>
                  <option value="Night Shift">Night Shift</option>
                  <option value="Rotational Shift">
                    Rotational Shift
                  </option>
                </select>
              </FormField>

              <FormField
                label="Assigned desk"
                icon={<BriefcaseBusiness className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.desk}
                  onChange={(event) =>
                    updateField("desk", event.target.value)
                  }
                  placeholder="Front Desk 1"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Joining date"
                icon={<CalendarDays className="h-4 w-4" />}
              >
                <input
                  required
                  type="date"
                  value={formData.joiningDate}
                  onChange={(event) =>
                    updateField("joiningDate", event.target.value)
                  }
                  className={inputClass}
                />
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  label="Address"
                  icon={<MapPin className="h-4 w-4" />}
                >
                  <textarea
                    rows={3}
                    value={formData.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    placeholder="Enter complete address"
                    className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </FormField>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={closeModal}
              className="btn-muted px-4 py-2 text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary px-5 py-2 text-sm"
            >
              Add Receptionist
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <span className="text-slate-400">{icon}</span>
        {label}
      </span>

      {children}
    </label>
  );
}