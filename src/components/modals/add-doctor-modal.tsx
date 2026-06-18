"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  BadgeIndianRupee,
  BriefcaseMedical,
  Clock3,
  DoorOpen,
  Hash,
  Mail,
  Phone,
  Stethoscope,
  UserRoundPlus,
  X,
} from "lucide-react";

export interface AddDoctorFormData {
  fullName: string;
  email: string;
  phone: string;
  specialization: string;
  registrationNumber: string;
  experience: string;
  consultationFee: string;
  availability: string;
  room: string;
}

interface AddDoctorModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (doctor: AddDoctorFormData) => void;
}

const initialFormData: AddDoctorFormData = {
  fullName: "",
  email: "",
  phone: "",
  specialization: "",
  registrationNumber: "",
  experience: "",
  consultationFee: "",
  availability: "Full Time",
  room: "",
};

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Endocrinologist",
  "Gynaecologist",
  "Neurologist",
  "Orthopaedic",
  "Paediatrician",
  "Psychiatrist",
  "Pulmonologist",
];

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export function AddDoctorModal({
  open,
  onClose,
  onAdd,
}: AddDoctorModalProps) {
  const [formData, setFormData] =
    useState<AddDoctorFormData>(initialFormData);

  if (!open) {
    return null;
  }

  const updateField = (
    field: keyof AddDoctorFormData,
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
                Add Doctor
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Add a new doctor to the clinic and configure their
                availability.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close add doctor modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                label="Doctor name"
                icon={<Stethoscope className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  placeholder="Dr. Full Name"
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
                  placeholder="doctor@clinic.com"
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
                label="Specialization"
                icon={<BriefcaseMedical className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.specialization}
                  onChange={(event) =>
                    updateField("specialization", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select specialization</option>

                  {specializations.map((specialization) => (
                    <option
                      key={specialization}
                      value={specialization}
                    >
                      {specialization}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Medical registration number"
                icon={<Hash className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.registrationNumber}
                  onChange={(event) =>
                    updateField(
                      "registrationNumber",
                      event.target.value
                    )
                  }
                  placeholder="MCI-123456"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Experience"
                icon={<Clock3 className="h-4 w-4" />}
              >
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.experience}
                  onChange={(event) =>
                    updateField("experience", event.target.value)
                  }
                  placeholder="Years of experience"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Consultation fee"
                icon={<BadgeIndianRupee className="h-4 w-4" />}
              >
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.consultationFee}
                  onChange={(event) =>
                    updateField(
                      "consultationFee",
                      event.target.value
                    )
                  }
                  placeholder="Consultation fee"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Availability"
                icon={<Clock3 className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.availability}
                  onChange={(event) =>
                    updateField("availability", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Morning Shift">
                    Morning Shift
                  </option>
                  <option value="Evening Shift">
                    Evening Shift
                  </option>
                  <option value="Visiting Consultant">
                    Visiting Consultant
                  </option>
                </select>
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  label="Consultation room"
                  icon={<DoorOpen className="h-4 w-4" />}
                >
                  <input
                    required
                    value={formData.room}
                    onChange={(event) =>
                      updateField("room", event.target.value)
                    }
                    placeholder="Room 101"
                    className={inputClass}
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
              Add Doctor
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