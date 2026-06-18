"use client";

import { FormEvent, useState } from "react";
import {
  CalendarDays,
  Clock3,
  MessageSquareText,
  Phone,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

export interface BookAppointmentFormData {
  patientName: string;
  phone: string;
  doctor: string;
  date: string;
  time: string;
  type: string;
  source: string;
  notes: string;
}

interface BookAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onBook: (data: BookAppointmentFormData) => void;
}

const initialFormData: BookAppointmentFormData = {
  patientName: "",
  phone: "",
  doctor: "",
  date: "",
  time: "",
  type: "",
  source: "Reception",
  notes: "",
};

const doctors = [
  "Dr. Sarah Mehta",
  "Dr. Arjun Kapoor",
  "Dr. Neha Gupta",
  "Dr. Rohan Verma",
];

const appointmentTypes = [
  "General Consultation",
  "Follow-up",
  "Diabetes Review",
  "Blood Pressure Review",
  "Routine Check-up",
  "Emergency Consultation",
];

export function BookAppointmentModal({
  open,
  onClose,
  onBook,
}: BookAppointmentModalProps) {
  const [formData, setFormData] =
    useState<BookAppointmentFormData>(initialFormData);

  if (!open) {
    return null;
  }

  const updateField = (
    field: keyof BookAppointmentFormData,
    value: string
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onBook(formData);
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
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <CalendarDays className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Book Appointment
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Schedule a patient appointment with an available doctor.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close appointment modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                label="Patient name"
                icon={<UserRound className="h-4 w-4" />}
              >
                <input
                  required
                  value={formData.patientName}
                  onChange={(event) =>
                    updateField("patientName", event.target.value)
                  }
                  placeholder="Enter patient name"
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
                label="Doctor"
                icon={<Stethoscope className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.doctor}
                  onChange={(event) =>
                    updateField("doctor", event.target.value)
                  }
                  className="modal-input"
                >
                  <option value="">Select doctor</option>

                  {doctors.map((doctor) => (
                    <option key={doctor} value={doctor}>
                      {doctor}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Appointment type"
                icon={<CalendarDays className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.type}
                  onChange={(event) =>
                    updateField("type", event.target.value)
                  }
                  className="modal-input"
                >
                  <option value="">Select appointment type</option>

                  {appointmentTypes.map((appointmentType) => (
                    <option
                      key={appointmentType}
                      value={appointmentType}
                    >
                      {appointmentType}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Appointment date"
                icon={<CalendarDays className="h-4 w-4" />}
              >
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(event) =>
                    updateField("date", event.target.value)
                  }
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Appointment time"
                icon={<Clock3 className="h-4 w-4" />}
              >
                <input
                  required
                  type="time"
                  value={formData.time}
                  onChange={(event) =>
                    updateField("time", event.target.value)
                  }
                  className="modal-input"
                />
              </FormField>

              <FormField
                label="Booking source"
                icon={<MessageSquareText className="h-4 w-4" />}
              >
                <select
                  required
                  value={formData.source}
                  onChange={(event) =>
                    updateField("source", event.target.value)
                  }
                  className="modal-input"
                >
                  <option value="Reception">Reception</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Phone">Phone</option>
                  <option value="Walk-in">Walk-in</option>
                  <option value="Website">Website</option>
                </select>
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  label="Additional notes"
                  icon={<MessageSquareText className="h-4 w-4" />}
                >
                  <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(event) =>
                      updateField("notes", event.target.value)
                    }
                    placeholder="Add symptoms, instructions or any important notes"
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
              Book Appointment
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