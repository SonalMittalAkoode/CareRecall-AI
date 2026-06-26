"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ClipboardList,
  Database,
  Pill,
  Search,
  ShieldCheck,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import {
  PatientRecordModal,
  type PatientRecordModalData,
} from "@/components/modals/patient-record-modal";
import {
  globalConsultations,
  globalPrescriptions,
  globalSummaries,
} from "@/mocks/platform-analytics";

type Consultation = (typeof globalConsultations)[number];
type Summary = (typeof globalSummaries)[number];
type Prescription = (typeof globalPrescriptions)[number];

type DataStatus =
  | "Ready"
  | "Needs Review"
  | "Missing Summary"
  | "Missing Prescription"
  | "Missing Data";

type PatientRecord = {
  recordId: string;
  consultationId: string;
  patient: string;
  clinicId: string;
  clinic: string;
  doctor: string;
  date: string;
  duration: string;
  consultationStatus: string;
  summaryId: string;
  summaryStatus: string;
  approvedDate: string;
  prescriptionId: string;
  medicines: string;
  prescribedMedicines: string[];
  patientSummary: string;
  approvalStatus: string;
  sharingStatus: string;
  dataStatus: DataStatus;
};

const medicinePool = [
  "Paracetamol 500mg",
  "Azithromycin 250mg",
  "Cetirizine 10mg",
  "Pantoprazole 40mg",
  "Vitamin D3",
  "ORS Sachet",
  "Cough Syrup",
  "Amoxicillin 500mg",
  "Ibuprofen 400mg",
  "Multivitamin Tablet",
  "Saline Nasal Spray",
  "Antacid Gel",
];

const patientSummaryPool = [
  "Patient reported mild fever, body pain and weakness. Doctor advised medication, hydration, rest and follow-up if symptoms continue.",
  "Patient came with cough, throat irritation and seasonal allergy symptoms. Doctor reviewed symptoms and prescribed supportive medicines.",
  "Patient complained of gastric discomfort and nausea. Doctor suggested diet control, hydration and prescribed medicines for acidity relief.",
  "Patient visited for routine consultation and general health concern. Doctor reviewed symptoms and provided prescription with lifestyle advice.",
  "Patient reported recurring headache and fatigue. Doctor advised rest, hydration, basic medication and follow-up if the issue persists.",
];

function getDataStatus(
  consultation: Consultation,
  summary?: Summary,
  prescription?: Prescription
): DataStatus {
  if (!summary && !prescription) return "Missing Data";
  if (!summary) return "Missing Summary";
  if (!prescription) return "Missing Prescription";

  if (
    consultation.status === "In Review" ||
    summary.status === "Review Required" ||
    prescription.approvalStatus === "Draft"
  ) {
    return "Needs Review";
  }

  return "Ready";
}

const patientRecords: PatientRecord[] = globalConsultations.map(
  (consultation, index) => {
    const summary =
      globalSummaries.find(
        (item) =>
          item.patient === consultation.patient &&
          item.clinicId === consultation.clinicId &&
          item.doctor === consultation.doctor &&
          item.consultationDate === consultation.date
      ) ?? globalSummaries[index];

    const prescription =
      globalPrescriptions.find(
        (item) =>
          item.patient === consultation.patient &&
          item.clinicId === consultation.clinicId &&
          item.doctor === consultation.doctor &&
          item.date === consultation.date
      ) ?? globalPrescriptions[index];

    const prescribedMedicines = [
      medicinePool[index % medicinePool.length],
      medicinePool[(index + 3) % medicinePool.length],
      ...(index % 2 === 0
        ? [medicinePool[(index + 6) % medicinePool.length]]
        : []),
    ];

    return {
      recordId: `record-${String(index + 1).padStart(4, "0")}`,
      consultationId: consultation.id,
      patient: consultation.patient,
      clinicId: consultation.clinicId,
      clinic: consultation.clinic,
      doctor: consultation.doctor,
      date: consultation.date,
      duration: consultation.duration,
      consultationStatus: consultation.status,
      summaryId: summary?.id ?? "Not Generated",
      summaryStatus: summary?.status ?? "Not Generated",
      approvedDate: summary?.approvedDate ?? "Pending",
      prescriptionId: prescription?.id ?? "Not Generated",
      medicines: prescription?.medicines ?? "Not Added",
      prescribedMedicines,
      patientSummary:
        patientSummaryPool[index % patientSummaryPool.length],
      approvalStatus: prescription?.approvalStatus ?? "Pending",
      sharingStatus: prescription?.sharingStatus ?? "Not Shared",
      dataStatus: getDataStatus(consultation, summary, prescription),
    };
  }
);

function buildPatientModalData(record: PatientRecord): PatientRecordModalData {
  const patientHistory = patientRecords.filter(
    (item) => item.patient === record.patient
  );

  const allMedicines = Array.from(
    new Set(patientHistory.flatMap((item) => item.prescribedMedicines))
  );

  return {
    recordId: record.recordId,
    patient: record.patient,
    clinic: record.clinic,
    doctor: record.doctor,
    totalConsultations: patientHistory.length,
    allMedicines,
    patientSummary: record.patientSummary,
    latestConsultationStatus: record.consultationStatus,
    latestSummaryStatus: record.summaryStatus,
    latestPrescriptionStatus: record.approvalStatus,
    latestSharingStatus: record.sharingStatus,
    consultationHistory: patientHistory.map((item) => ({
      recordId: item.recordId,
      consultationId: item.consultationId,
      doctor: item.doctor,
      date: item.date,
      duration: item.duration,
      status: item.consultationStatus,
      summaryStatus: item.summaryStatus,
      prescriptionStatus: item.approvalStatus,
    })),
  };
}

export default function PatientRecordsPage() {
  const [search, setSearch] = useState("");
  const [clinicFilter, setClinicFilter] = useState("All Clinics");
  const [statusFilter, setStatusFilter] = useState("All Records");
  const [selectedRecord, setSelectedRecord] = useState<PatientRecord | null>(
    null
  );
  const [toast, setToast] = useState("");

  const clinics = useMemo(
    () => Array.from(new Set(patientRecords.map((record) => record.clinic))),
    []
  );

  const visibleRecords = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return patientRecords.filter((record) => {
      const matchesSearch =
        !searchValue ||
        Object.values(record).join(" ").toLowerCase().includes(searchValue);

      const matchesClinic =
        clinicFilter === "All Clinics" || record.clinic === clinicFilter;

      const matchesStatus =
        statusFilter === "All Records" || record.dataStatus === statusFilter;

      return matchesSearch && matchesClinic && matchesStatus;
    });
  }, [search, clinicFilter, statusFilter]);

  const selectedModalRecord = useMemo(
    () => (selectedRecord ? buildPatientModalData(selectedRecord) : null),
    [selectedRecord]
  );

  const totalRecords = patientRecords.length;
  const readyRecords = patientRecords.filter(
    (record) => record.dataStatus === "Ready"
  ).length;
  const reviewRecords = patientRecords.filter(
    (record) => record.dataStatus === "Needs Review"
  ).length;
  const sharedPrescriptions = patientRecords.filter(
    (record) => record.sharingStatus === "Shared"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Super Admin Records
          </p>

          <h1 className="mt-1 text-[28px] font-bold text-slate-950">
            Patient Records
          </h1>

          <p className="mt-1 max-w-3xl text-sm text-slate-500">
            One read-only place to view patient consultations, summaries and
            prescriptions across all clinics.
          </p>
        </div>

        <button
          onClick={() =>
            setToast("Dataset export will be connected with backend later")
          }
          className="btn-soft w-fit px-4 py-2 text-sm"
        >
          Prepare Dataset
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <RecordStatCard
          icon={ClipboardList}
          label="Total Patient Records"
          value={totalRecords}
          hint="Consultation-linked records"
        />

        <RecordStatCard
          icon={ShieldCheck}
          label="AI Ready Records"
          value={readyRecords}
          hint="Summary and prescription complete"
        />

        <RecordStatCard
          icon={Activity}
          label="Needs Review"
          value={reviewRecords}
          hint="Doctor/admin review required"
        />

        <RecordStatCard
          icon={Pill}
          label="Prescriptions Shared"
          value={sharedPrescriptions}
          hint="Already shared with patients"
        />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, clinic, doctor, consultation ID, summary ID or prescription ID..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={clinicFilter}
            onChange={(event) => setClinicFilter(event.target.value)}
            className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          >
            <option>All Clinics</option>
            {clinics.map((clinic) => (
              <option key={clinic}>{clinic}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          >
            <option>All Records</option>
            <option>Ready</option>
            <option>Needs Review</option>
            <option>Missing Summary</option>
            <option>Missing Prescription</option>
            <option>Missing Data</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Patient</th>
                <th className="px-5 py-3 font-bold">Clinic</th>
                <th className="px-5 py-3 font-bold">Doctor</th>
                <th className="px-5 py-3 font-bold">Consultation</th>
                <th className="px-5 py-3 font-bold">Summary</th>
                <th className="px-5 py-3 font-bold">Prescription</th>
                <th className="px-5 py-3 font-bold">Sharing</th>
                <th className="px-5 py-3 font-bold">Data Status</th>
                <th className="px-5 py-3 font-bold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleRecords.map((record) => (
                <tr
                  key={record.recordId}
                  className="border-t border-slate-100 align-top transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">
                      {record.patient}
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      {record.recordId}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href={`/super-admin/clinics/${record.clinicId}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {record.clinic}
                    </Link>
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {record.doctor}
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-900">
                      {record.consultationId}
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      {record.date} • {record.duration}
                    </div>

                    <div className="mt-2">
                      <StatusBadge status={record.consultationStatus} />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-900">
                      {record.summaryId}
                    </div>

                    <div className="mt-2">
                      <StatusBadge status={record.summaryStatus} />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-900">
                      {record.prescriptionId}
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      {record.medicines}
                    </div>

                    <div className="mt-2">
                      <StatusBadge status={record.approvalStatus} />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={record.sharingStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={record.dataStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="btn-muted px-3 py-1.5 text-xs"
                      >
                        View Records
                      </button>

                      <Link
                        href={`/super-admin/clinics/${record.clinicId}`}
                        className="btn-soft px-3 py-1.5 text-xs"
                      >
                        View Clinic
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}

              {visibleRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-10 text-center text-sm text-slate-500"
                  >
                    No patient records found for your current search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
          <span>
            Showing {visibleRecords.length} of {patientRecords.length} records
          </span>

          <div className="flex gap-2">
            <button className="btn-muted px-3 py-1.5">Prev</button>
            <button className="btn-muted px-3 py-1.5">Next</button>
          </div>
        </div>
      </div>

      <PatientRecordModal
        open={selectedRecord !== null}
        record={selectedModalRecord}
        onClose={() => setSelectedRecord(null)}
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function RecordStatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-950">{value}</h3>

          <p className="mt-1 text-xs text-slate-400">{hint}</p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}