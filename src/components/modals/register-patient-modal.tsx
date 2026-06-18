"use client";

import { FormEvent, useState } from "react";
import {
  CalendarDays,
  Droplets,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldPlus,
  UserRoundPlus,
  X,
} from "lucide-react";

export interface RegisterPatientFormData {
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  emergencyContact: string;
  address: string;
  existingCondition: string;
  allergies: string;
}

interface RegisterPatientModalProps {
  open: boolean;
  onClose: () => void;
  onRegister: (data: RegisterPatientFormData) => void;
}

const initialFormData: RegisterPatientFormData = {
  fullName: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  bloodGroup: "",
  emergencyContact: "",
  address: "",
  existingCondition: "",
  allergies: "",
};

export function RegisterPatientModal({
  open,
  onClose,
  onRegister,
}: RegisterPatientModalProps) {
  const [formData, setFormData] =
    useState<RegisterPatientFormData>(initialFormData);

  if (!open) {
    return null;
  }

  const updateField = (
    field: keyof RegisterPatientFormData,
    value: string
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onRegister(formData);
    setFormData(initialFormData);
    onClose();
  };

  const handleClose = () => {
    setFormData(initialFormData);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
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
                Register Patient
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Create a new patient profile and medical record.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close patient modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
            <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex gap-3">
                <ShieldPlus className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />

                <div>
                  <p className="text-sm font-semibold text-blue-950">
                    Patient information
                  </p>

                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Enter accurate contact and medical information so
                    doctors can access the correct patient context.
                  </p>
                </div>
              </div>
            </div>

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
                  placeholder="Enter patient full name"
                  className="modal-input"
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
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Email address"
                icon={<Mail className="h-4 w-4" />}
              >
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  placeholder="patient@example.com"
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Date of birth"
                icon={<CalendarDays className="h-4 w-4" />}
              >
                <input
                  required
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(event) =>
                    updateField("dateOfBirth", event.target.value)
                  }
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Gender"
                icon={<UserRoundPlus className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.gender}
                  onChange={(event) =>
                    updateField("gender", event.target.value)
                  }
                  className="modal-input"
                >
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </FormField>

              <FormField
                label="Blood group"
                icon={<Droplets className="h-4 w-4" />}
              >
                <select
                  value={formData.bloodGroup}
                  onChange={(event) =>
                    updateField("bloodGroup", event.target.value)
                  }
                  className="modal-input"
                >
                  <option value="">Select blood group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </FormField>

              <FormField
                label="Emergency contact"
                icon={<Phone className="h-4 w-4" />}
              >
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(event) =>
                    updateField(
                      "emergencyContact",
                      event.target.value
                    )
                  }
                  placeholder="Emergency contact number"
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Existing condition"
                icon={<HeartPulse className="h-4 w-4" />}
              >
                <input
                  value={formData.existingCondition}
                  onChange={(event) =>
                    updateField(
                      "existingCondition",
                      event.target.value
                    )
                  }
                  placeholder="Diabetes, hypertension, etc."
                  className="modal-input"
                />
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  label="Allergies"
                  icon={<HeartPulse className="h-4 w-4" />}
                >
                  <input
                    value={formData.allergies}
                    onChange={(event) =>
                      updateField("allergies", event.target.value)
                    }
                    placeholder="Medicine or food allergies"
                    className="modal-input"
                  />
                </FormField>
              </div>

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
                    className="modal-input resize-none"
                  />
                </FormField>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              className="btn-muted px-4 py-2 text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary px-5 py-2 text-sm"
            >
              Register Patient
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 0.625rem;
          background: white;
          padding: 0.7rem 0.85rem;
          font-size: 0.875rem;
          color: #0f172a;
          outline: none;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .modal-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }
      `}</style>
    </div>
  );
}

function FormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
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