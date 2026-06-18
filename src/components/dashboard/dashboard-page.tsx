"use client";

import { Activity } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";

import {
  appointments,
  chartData,
  consultations,
} from "@/mocks/clinic";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";

import {
  BookAppointmentModal,
  BookAppointmentFormData,
} from "@/components/modals/book-appointment-modal";

import {
  RegisterPatientModal,
  RegisterPatientFormData,
} from "@/components/modals/register-patient-modal";

import { WaitingQueueModal } from "@/components/modals/waiting-queue-modal";

import { WelcomeBanner } from "./welcome-banner";
import { StatCard } from "./stat-card";

import { AddDoctorModal } from "@/components/modals/add-doctor-modal";
import type { AddDoctorFormData } from "@/components/modals/add-doctor-modal";

import { AddReceptionistModal } from "@/components/modals/add-receptionist-modal";
import type { AddReceptionistFormData } from "@/components/modals/add-receptionist-modal";

import { ViewReportsModal } from "@/components/modals/view-reports-modal";

type Role = "admin" | "receptionist" | "doctor";

const copy = {
  admin: {
    title: "Good morning, Clinic Admin",
    subtitle: "Here is what is happening in your clinic today.",
    buttons: ["Add Doctor", "Add Receptionist", "View Reports"],
    stats: [
      "Today's Appointments",
      "Active Doctors",
      "Total Patients",
      "Completed Consultations",
      "Pending Summaries",
      "Prescriptions Shared",
    ],
  },

  receptionist: {
    title: "Welcome back",
    subtitle: "Manage today's appointments and patient flow.",
    buttons: ["Book Appointment", "Register Patient"],
    stats: [
      "Today's Appointments",
      "Waiting Patients",
      "Confirmed Appointments",
      "Pending WhatsApp Requests",
      "Cancelled Appointments",
      "Available Doctors",
    ],
  },

  doctor: {
    title: "Good morning, Dr. Sarah Mehta",
    subtitle: "You have 8 appointments scheduled today.",
    buttons: ["View Waiting Queue"],
    stats: [
      "Today's Appointments",
      "Waiting Patients",
      "Completed Consultations",
      "Pending Summaries",
      "Draft Prescriptions",
      "Follow-ups Due",
    ],
  },
};

export function DashboardPage({ role }: { role: Role }) {
  const [toast, setToast] = useState("");
  const [rows, setRows] = useState(appointments);
  const [mounted, setMounted] = useState(false);

  const [isWaitingQueueOpen, setIsWaitingQueueOpen] =
    useState(false);

  const [isBookAppointmentOpen, setIsBookAppointmentOpen] =
    useState(false);

  const [isRegisterPatientOpen, setIsRegisterPatientOpen] =
    useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const [isAddDoctorOpen, setIsAddDoctorOpen] =
  useState(false);

  const [isAddReceptionistOpen, setIsAddReceptionistOpen] =
    useState(false);

  const [isViewReportsOpen, setIsViewReportsOpen] =
    useState(false);

  const waitingQueueAppointments = rows.filter((appointment) => {
    const status = appointment.status.toLowerCase();

    return status === "waiting" || status === "arrived";
  });

  const handleWelcomeAction = (button: string) => {
  if (
    role === "doctor" &&
    button === "View Waiting Queue"
  ) {
    setIsWaitingQueueOpen(true);
    return;
  }

  if (
    role === "receptionist" &&
    button === "Book Appointment"
  ) {
    setIsBookAppointmentOpen(true);
    return;
  }

  if (
    role === "receptionist" &&
    button === "Register Patient"
  ) {
    setIsRegisterPatientOpen(true);
    return;
  }

  if (role === "admin" && button === "Add Doctor") {
    setIsAddDoctorOpen(true);
    return;
  }

  if (
    role === "admin" &&
    button === "Add Receptionist"
  ) {
    setIsAddReceptionistOpen(true);
    return;
  }

  if (role === "admin" && button === "View Reports") {
    setIsViewReportsOpen(true);
    return;
  }

  setToast(`${button} opened`);
};

  const handleBookAppointment = (
    formData: BookAppointmentFormData
  ) => {
    const newAppointment: (typeof appointments)[number] = {
      time: formData.time,
      patient: formData.patientName,
      doctor: formData.doctor,
      type: formData.type,
      source: formData.source,
      status: "Confirmed",
    };

    setRows((currentRows) => [
      newAppointment,
      ...currentRows,
    ]);

    setToast(
      `Appointment booked for ${formData.patientName} with ${formData.doctor}`
    );
  };

  const handleRegisterPatient = (
    formData: RegisterPatientFormData
  ) => {
    setToast(
      `${formData.fullName} has been registered successfully`
    );
  };


  const handleAddDoctor = (
  formData: AddDoctorFormData
) => {
  setToast(
    `${formData.fullName} has been added as ${formData.specialization}`
  );
};

const handleAddReceptionist = (
  formData: AddReceptionistFormData
) => {
  setToast(
    `${formData.fullName} has been added as a receptionist`
  );
};

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title={copy[role].title}
        subtitle={copy[role].subtitle}
        actions={copy[role].buttons.map((button) => (
          <button
            key={button}
            type="button"
            onClick={() => handleWelcomeAction(button)}
            className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            {button}
          </button>
        ))}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {copy[role].stats.map((label, index) => (
          <StatCard
            key={label}
            label={label}
            value={
              ["42", "12", "3,284", "31", "6", "24"][
                index
              ]
            }
          />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Appointment analytics
            </h2>

            <StatusBadge status="Connected" />
          </div>

          <div className="h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#edf2f7" />

                  <XAxis
                    dataKey="day"
                    tickLine={false}
                  />

                  <YAxis tickLine={false} />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="appointments"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />

                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke="#16a34a"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-lg bg-slate-50" />
            )}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold">
            WhatsApp activity
          </h2>

          <div className="mt-4 h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="day" />

                  <Tooltip />

                  <Bar
                    dataKey="appointments"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-lg bg-slate-50" />
            )}
          </div>
        </div>
      </section>

      {role === "doctor" ? (
        <DoctorFocus />
      ) : (
        <AppointmentWorklist
          rows={rows}
          setRows={setRows}
          role={role}
        />
      )}

      <BookAppointmentModal
        open={isBookAppointmentOpen}
        onClose={() => setIsBookAppointmentOpen(false)}
        onBook={handleBookAppointment}
      />

      <RegisterPatientModal
        open={isRegisterPatientOpen}
        onClose={() => setIsRegisterPatientOpen(false)}
        onRegister={handleRegisterPatient}
      />

      <WaitingQueueModal
        open={isWaitingQueueOpen}
        appointments={waitingQueueAppointments}
        onClose={() => setIsWaitingQueueOpen(false)}
        onStartConsultation={(appointment) => {
          setIsWaitingQueueOpen(false);

          setToast(
            `Starting consultation for ${appointment.patient}`
          );
        }}
      />

      <AddDoctorModal
  open={isAddDoctorOpen}
  onClose={() => setIsAddDoctorOpen(false)}
  onAdd={handleAddDoctor}
/>

<AddReceptionistModal
  open={isAddReceptionistOpen}
  onClose={() => setIsAddReceptionistOpen(false)}
  onAdd={handleAddReceptionist}
/>

<ViewReportsModal
  open={isViewReportsOpen}
  onClose={() => setIsViewReportsOpen(false)}
  onExport={(reportName) => {
    setToast(`${reportName} report exported successfully`);
  }}
/>

      {toast && (
        <Toast
          message={toast}
          onClose={() => setToast("")}
        />
      )}
    </div>
  );
}

function AppointmentWorklist({
  rows,
  setRows,
  role,
}: {
  rows: typeof appointments;
  setRows: (rows: typeof appointments) => void;
  role: Role;
}) {
  const update = (index: number, status: string) => {
    setRows(
      rows.map((row, rowIndex) =>
        rowIndex === index
          ? {
              ...row,
              status,
            }
          : row
      )
    );
  };

  const appointmentHeadings = [
    "Time",
    "Patient",
    "Doctor",
    "Type",
    "Source",
    "Status",
    "Actions",
  ];

  const adminHeadings = [
    "Patient",
    "Doctor",
    "Date",
    "Summary Status",
    "Prescription Status",
    "Action",
  ];

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <h2 className="text-xl font-semibold">
          {role === "admin"
            ? "Recent consultations"
            : "Main appointment table"}
        </h2>

        <button
          type="button"
          className="btn-soft px-3 py-2 text-sm"
        >
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {(role === "admin"
                ? adminHeadings
                : appointmentHeadings
              ).map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 font-bold"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {role === "admin"
              ? consultations.map((row) => (
                  <tr
                    key={`${row.patient}-${row.date}`}
                    className="border-t border-slate-100"
                  >
                    <td className="px-5 py-4 font-semibold">
                      {row.patient}
                    </td>

                    <td className="px-5 py-4">
                      {row.doctor}
                    </td>

                    <td className="px-5 py-4">
                      {row.date}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={row.summaryStatus}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={row.prescriptionStatus}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        className="btn-soft px-3 py-1.5 text-xs"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              : rows.map((row, index) => (
                  <tr
                    key={`${row.time}-${row.patient}-${index}`}
                    className="border-t border-slate-100"
                  >
                    <td className="px-5 py-4 font-semibold">
                      {row.time}
                    </td>

                    <td className="px-5 py-4">
                      {row.patient}
                    </td>

                    <td className="px-5 py-4">
                      {row.doctor}
                    </td>

                    <td className="px-5 py-4">
                      {row.type}
                    </td>

                    <td className="px-5 py-4">
                      {row.source}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={row.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Confirm",
                          "Reschedule",
                          "Cancel",
                          "Mark Arrived",
                          "Mark Waiting",
                        ].map((action) => (
                          <button
                            key={action}
                            type="button"
                            onClick={() =>
                              update(
                                index,
                                action === "Cancel"
                                  ? "Cancelled"
                                  : action === "Confirm"
                                    ? "Confirmed"
                                    : action.replace(
                                        "Mark ",
                                        ""
                                      )
                              )
                            }
                            className="btn-muted px-2 py-1 text-xs"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DoctorFocus() {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="card p-5">
        <h2 className="text-xl font-semibold">
          Today&apos;s appointment timeline
        </h2>

        <div className="mt-4 space-y-3">
          {appointments.map((appointment) => (
            <div
              key={`${appointment.time}-${appointment.patient}`}
              className="flex gap-3 rounded-lg border border-slate-100 p-3"
            >
              <div className="font-bold text-blue-700">
                {appointment.time}
              </div>

              <div>
                <p className="font-semibold">
                  {appointment.patient}
                </p>

                <p className="text-sm text-slate-500">
                  {appointment.type} with{" "}
                  {appointment.doctor}
                </p>
              </div>

              <div className="ml-auto">
                <StatusBadge
                  status={appointment.status}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-xl font-semibold">
          Next appointment
        </h2>

        <div className="mt-4 rounded-lg bg-blue-50 p-4">
          <p className="text-sm text-blue-700">
            09:00 AM
          </p>

          <p className="mt-1 text-2xl font-bold">
            Ananya Sharma
          </p>

          <p className="mt-2 text-sm text-slate-600">
            Diabetes follow-up, glucose log review, medication
            adherence check.
          </p>

          <a
            href="/doctor/consultations/consultation-001"
            className="btn-primary mt-4 inline-flex px-4 py-2 text-sm"
          >
            Start consultation
          </a>
        </div>

        <InfoCard
          title="Follow-up reminders"
          items={[
            "Meera Nair - migraine review",
            "Kabir Khan - asthma control test",
            "Rohan Iyer - BP reading update",
          ]}
          compact
        />
      </div>
    </section>
  );
}

function InfoCard({
  title,
  items,
  compact = false,
}: {
  title: string;
  items: string[];
  compact?: boolean;
}) {
  return (
    <div className={compact ? "mt-4" : "card p-5"}>
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"
          >
            <Activity className="h-4 w-4 text-blue-600" />

            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}