"use client";

import { useState } from "react";
import {
  CalendarCheck,
  Clock3,
  Download,
  FileText,
  History,
  Mail,
  MessageCircle,
  Phone,
  Pill,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { appointments, consultations, patients } from "@/mocks/clinic";
import { StatusBadge } from "./common/status-badge";

type TabName =
  | "Overview"
  | "Appointments"
  | "Consultations"
  | "Prescriptions"
  | "Medical History"
  | "Documents"
  | "Communication";

const tabs: TabName[] = [
  "Overview",
  "Appointments",
  "Consultations",
  "Prescriptions",
  "Medical History",
  "Documents",
  "Communication",
];

const timeline = [
  {
    title: "Appointment booked",
    time: "16 Jun 2026, 09:00 AM",
    icon: CalendarCheck,
  },
  {
    title: "Reminder sent",
    time: "16 Jun 2026, 10:00 AM",
    icon: MessageCircle,
  },
  {
    title: "Patient checked in",
    time: "16 Jun 2026, 11:00 AM",
    icon: UserRound,
  },
  {
    title: "Consultation completed",
    time: "16 Jun 2026, 12:00 PM",
    icon: FileText,
  },
  {
    title: "Summary approved",
    time: "16 Jun 2026, 01:00 PM",
    icon: FileText,
  },
  {
    title: "Prescription shared",
    time: "16 Jun 2026, 02:00 PM",
    icon: Pill,
  },
  {
    title: "Follow-up scheduled",
    time: "16 Jun 2026, 03:00 PM",
    icon: CalendarCheck,
  },
];

const patientAppointments = [
  {
    id: "APT-001",
    date: "16 Jun 2026",
    time: "09:00 AM",
    type: "Follow-up",
    doctor: "Dr. Sarah Mehta",
    status: "Completed",
  },
  {
    id: "APT-002",
    date: "23 Jun 2026",
    time: "10:30 AM",
    type: "General Consultation",
    doctor: "Dr. Sarah Mehta",
    status: "Scheduled",
  },
  {
    id: "APT-003",
    date: "10 Jul 2026",
    time: "11:00 AM",
    type: "Diabetes Review",
    doctor: "Dr. Sarah Mehta",
    status: "Scheduled",
  },
];

const patientConsultations = [
  {
    id: "CON-001",
    date: "16 Jun 2026",
    doctor: "Dr. Sarah Mehta",
    diagnosis: "Type 2 Diabetes",
    notes:
      "Blood sugar levels have improved. Continue the current medication and maintain a balanced diet.",
    status: "Completed",
  },
  {
    id: "CON-002",
    date: "20 May 2026",
    doctor: "Dr. Sarah Mehta",
    diagnosis: "Diabetes follow-up",
    notes:
      "Patient reported mild fatigue. Vitamin D test and regular glucose monitoring were advised.",
    status: "Completed",
  },
];

const patientPrescriptions = [
  {
    id: "PRE-001",
    medicine: "Metformin",
    dosage: "500 mg",
    frequency: "Twice daily",
    duration: "30 days",
    prescribedBy: "Dr. Sarah Mehta",
    status: "Active",
  },
  {
    id: "PRE-002",
    medicine: "Vitamin D3",
    dosage: "60,000 IU",
    frequency: "Once weekly",
    duration: "8 weeks",
    prescribedBy: "Dr. Sarah Mehta",
    status: "Active",
  },
  {
    id: "PRE-003",
    medicine: "Paracetamol",
    dosage: "500 mg",
    frequency: "When required",
    duration: "5 days",
    prescribedBy: "Dr. Sarah Mehta",
    status: "Completed",
  },
];

const medicalHistory = [
  {
    id: "HIS-001",
    date: "16 Jun 2026",
    title: "Type 2 Diabetes follow-up",
    description:
      "Blood glucose levels reviewed. Medication and diet plan continued.",
  },
  {
    id: "HIS-002",
    date: "20 May 2026",
    title: "Vitamin D deficiency",
    description:
      "Vitamin D supplements prescribed after reviewing the laboratory report.",
  },
  {
    id: "HIS-003",
    date: "02 Apr 2026",
    title: "Type 2 Diabetes diagnosed",
    description:
      "Patient diagnosed with Type 2 Diabetes and started on Metformin.",
  },
];

const patientDocuments = [
  {
    id: "DOC-001",
    name: "Blood Test Report",
    type: "PDF",
    date: "15 Jun 2026",
    size: "1.2 MB",
  },
  {
    id: "DOC-002",
    name: "Diabetes Consultation Summary",
    type: "PDF",
    date: "16 Jun 2026",
    size: "650 KB",
  },
  {
    id: "DOC-003",
    name: "Prescription",
    type: "PDF",
    date: "16 Jun 2026",
    size: "420 KB",
  },
  {
    id: "DOC-004",
    name: "Vitamin D Test Report",
    type: "PDF",
    date: "20 May 2026",
    size: "890 KB",
  },
];

const communications = [
  {
    id: "COM-001",
    channel: "WhatsApp",
    title: "Appointment reminder",
    message:
      "Your appointment with Dr. Sarah Mehta is scheduled for 23 Jun 2026 at 10:30 AM.",
    date: "22 Jun 2026, 10:00 AM",
    status: "Delivered",
  },
  {
    id: "COM-002",
    channel: "Email",
    title: "Prescription shared",
    message:
      "Your latest prescription and consultation summary have been shared.",
    date: "16 Jun 2026, 02:00 PM",
    status: "Sent",
  },
  {
    id: "COM-003",
    channel: "Phone",
    title: "Follow-up confirmation",
    message:
      "Patient confirmed availability for the upcoming follow-up appointment.",
    date: "16 Jun 2026, 03:30 PM",
    status: "Completed",
  },
];

export function PatientProfile({
  receptionistView = false,
}: {
  receptionistView?: boolean;
}) {
  const [tab, setTab] = useState<TabName>("Overview");
  const patient = patients[0];

  const visibleTabs = tabs.filter(
    (item) =>
      !receptionistView ||
      ![
        "Consultations",
        "Prescriptions",
        "Medical History",
        "Documents",
      ].includes(item)
  );

  const renderTabContent = () => {
    switch (tab) {
      case "Appointments":
        return (
          <AppointmentsSection
            receptionistView={receptionistView}
          />
        );

      case "Consultations":
        return <ConsultationsSection />;

      case "Prescriptions":
        return <PrescriptionsSection />;

      case "Medical History":
        return <MedicalHistorySection />;

      case "Documents":
        return <DocumentsSection />;

      case "Communication":
        return <CommunicationSection />;

      case "Overview":
      default:
        return (
          <OverviewSection
            patient={patient}
            receptionistView={receptionistView}
          />
        );
    }
  };

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-800">
            {String(patient.name).charAt(0)}
          </div>

          <div className="flex-1">
            <h1 className="text-[28px] font-bold">
              {patient.name}
            </h1>

            <p className="text-sm text-slate-500">
              {patient.age} years, {patient.gender} -{" "}
              {patient.phone} - {patient.id}
            </p>
          </div>

          <StatusBadge status="Confirmed" />
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto">
          {visibleTabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={
                tab === item
                  ? "btn-primary shrink-0 px-3 py-2 text-sm"
                  : "btn-muted shrink-0 px-3 py-2 text-sm"
              }
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_305px]">
        <div className="card min-w-0 p-5">
          {renderTabContent()}
        </div>

        <PatientTimeline />
      </section>
    </div>
  );
}

function OverviewSection({
  patient,
  receptionistView,
}: {
  patient: (typeof patients)[number];
  receptionistView: boolean;
}) {
  const overviewItems = [
    {
      label: "Existing conditions",
      value: receptionistView
        ? "Hidden for receptionist view"
        : patient.condition,
    },
    {
      label: "Allergies",
      value: receptionistView
        ? "Hidden for receptionist view"
        : patient.allergies,
    },
    {
      label: "Current medications",
      value: receptionistView
        ? "Hidden for receptionist view"
        : "Metformin 500 mg, Vitamin D3",
    },
    {
      label: "Previous visits",
      value: appointments
        .map((item) => `${item.time} ${item.type}`)
        .join(", "),
    },
    {
      label: "Consultation notes",
      value: receptionistView
        ? "Not available"
        : consultations[0]?.summaryStatus ?? "Review required",
    },
    {
      label: "Communication",
      value: "WhatsApp reminders enabled",
    },
  ];

  return (
    <>
      <div className="flex items-center gap-2">
        <UserRound className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">Overview</h2>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {overviewItems.map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-slate-50 p-4"
          >
            <p className="text-xs font-semibold uppercase text-slate-400">
              {item.label}
            </p>

            <p className="mt-2 text-sm font-semibold text-slate-700">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

function AppointmentsSection({
  receptionistView,
}: {
  receptionistView: boolean;
}) {
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-blue-700" />
            <h2 className="text-xl font-semibold">
              Appointments
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            View upcoming and previous patient appointments.
          </p>
        </div>

        {receptionistView && (
          <button
            type="button"
            className="btn-primary px-4 py-2 text-sm"
          >
            Book appointment
          </button>
        )}
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Appointment ID</th>
              <th className="px-4 py-3">Date and time</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Doctor</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {patientAppointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-t border-slate-100"
              >
                <td className="px-4 py-4 font-semibold">
                  {appointment.id}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  <p>{appointment.date}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {appointment.time}
                  </p>
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {appointment.type}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {appointment.doctor}
                </td>

                <td className="px-4 py-4">
                  <StatusBadge status={appointment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ConsultationsSection() {
  return (
    <>
      <div className="flex items-center gap-2">
        <Stethoscope className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">
          Consultations
        </h2>
      </div>

      <p className="mt-1 text-sm text-slate-500">
        Clinical notes and previous consultation details.
      </p>

      <div className="mt-5 space-y-4">
        {patientConsultations.map((consultation) => (
          <div
            key={consultation.id}
            className="rounded-xl border border-slate-100 p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">
                    {consultation.diagnosis}
                  </h3>

                  <StatusBadge status={consultation.status} />
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  {consultation.date} • {consultation.doctor}
                </p>
              </div>

              <span className="text-xs font-medium text-slate-400">
                {consultation.id}
              </span>
            </div>

            <div className="mt-4 rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">
                Consultation notes
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                {consultation.notes}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function PrescriptionsSection() {
  return (
    <>
      <div className="flex items-center gap-2">
        <Pill className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">
          Prescriptions
        </h2>
      </div>

      <p className="mt-1 text-sm text-slate-500">
        Current and previous medicines prescribed to the
        patient.
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Medicine</th>
              <th className="px-4 py-3">Dosage</th>
              <th className="px-4 py-3">Frequency</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Prescribed by</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {patientPrescriptions.map((prescription) => (
              <tr
                key={prescription.id}
                className="border-t border-slate-100"
              >
                <td className="px-4 py-4 font-semibold">
                  {prescription.medicine}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {prescription.dosage}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {prescription.frequency}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {prescription.duration}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {prescription.prescribedBy}
                </td>

                <td className="px-4 py-4">
                  <StatusBadge status={prescription.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function MedicalHistorySection() {
  return (
    <>
      <div className="flex items-center gap-2">
        <History className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">
          Medical History
        </h2>
      </div>

      <p className="mt-1 text-sm text-slate-500">
        Complete record of diagnoses and previous treatments.
      </p>

      <div className="mt-5 space-y-2">
        {medicalHistory.map((historyItem, index) => (
          <div
            key={historyItem.id}
            className="relative flex gap-4 pb-6"
          >
            {index !== medicalHistory.length - 1 && (
              <div className="absolute left-4 top-8 h-full w-px bg-slate-200" />
            )}

            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
              <FileText className="h-4 w-4" />
            </div>

            <div className="flex-1 rounded-xl border border-slate-100 p-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-semibold text-slate-900">
                  {historyItem.title}
                </h3>

                <span className="text-xs font-medium text-slate-400">
                  {historyItem.date}
                </span>
              </div>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {historyItem.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function DocumentsSection() {
  return (
    <>
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">Documents</h2>
      </div>

      <p className="mt-1 text-sm text-slate-500">
        Medical reports, consultation summaries and
        prescriptions.
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {patientDocuments.map((document) => (
          <div
            key={document.id}
            className="flex items-center gap-4 rounded-xl border border-slate-100 p-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <FileText className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {document.name}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {document.type} • {document.size} •{" "}
                {document.date}
              </p>
            </div>

            <button
              type="button"
              aria-label={`Download ${document.name}`}
              className="btn-muted flex h-9 w-9 shrink-0 items-center justify-center"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function CommunicationSection() {
  const getCommunicationIcon = (channel: string) => {
    if (channel === "Email") {
      return Mail;
    }

    if (channel === "Phone") {
      return Phone;
    }

    return MessageCircle;
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5 text-blue-700" />
        <h2 className="text-xl font-semibold">
          Communication
        </h2>
      </div>

      <p className="mt-1 text-sm text-slate-500">
        WhatsApp, email and phone communication with the
        patient.
      </p>

      <div className="mt-5 grid gap-4">
        {communications.map((communication) => {
          const CommunicationIcon = getCommunicationIcon(
            communication.channel
          );

          return (
            <div
              key={communication.id}
              className="rounded-xl border border-slate-100 p-4"
            >
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <CommunicationIcon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {communication.title}
                      </p>

                      <p className="mt-1 text-xs font-medium text-blue-700">
                        {communication.channel}
                      </p>
                    </div>

                    <StatusBadge status={communication.status} />
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {communication.message}
                  </p>

                  <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                    <Clock3 className="h-3.5 w-3.5" />
                    {communication.date}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function PatientTimeline() {
  return (
    <aside className="card h-fit p-5">
      <h2 className="text-xl font-semibold">Patient timeline</h2>

      <div className="mt-5 space-y-4">
        {timeline.map((event) => {
          const Icon = event.icon;

          return (
            <div key={event.title} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                <Icon className="h-4 w-4" />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {event.title}
                </p>

                <p className="mt-0.5 text-xs text-slate-500">
                  {event.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}