"use client";

import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  FileText,
  Pill,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";

export type PatientRecordModalData = {
  recordId: string;
  patient: string;
  clinic: string;
  doctor: string;
  totalConsultations: number;
  allMedicines: string[];
  patientSummary: string;
  latestConsultationStatus: string;
  latestSummaryStatus: string;
  latestPrescriptionStatus: string;
  latestSharingStatus: string;
  consultationHistory: {
    recordId: string;
    consultationId: string;
    doctor: string;
    date: string;
    duration: string;
    status: string;
    summaryStatus: string;
    prescriptionStatus: string;
  }[];
};

export function PatientRecordModal({
  open,
  record,
  onClose,
}: {
  open: boolean;
  record: PatientRecordModalData | null;
  onClose: () => void;
}) {
  if (!open || !record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6">
      <button
        aria-label="Close patient record modal"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
              Patient Record
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-950">
              {record.patient}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {record.clinic} • {record.doctor}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          <div className="grid gap-4 md:grid-cols-3">
            <ModalStatCard
              icon={ClipboardList}
              label="Total Consultations"
              value={record.totalConsultations}
              hint="All consultations done for this patient"
            />

            <ModalStatCard
              icon={Pill}
              label="Medicines Prescribed"
              value={record.allMedicines.length}
              hint="Unique medicines prescribed by doctor"
            />

            <ModalStatCard
              icon={ShieldCheck}
              label="Latest Prescription"
              value={record.latestPrescriptionStatus}
              hint={record.latestSharingStatus}
            />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <h3 className="font-bold text-slate-950">Patient Summary</h3>
              </div>

              <p className="text-sm leading-6 text-slate-600">
                {record.patientSummary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge status={record.latestSummaryStatus} />
                <StatusBadge status={record.latestConsultationStatus} />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Pill className="h-4 w-4 text-blue-600" />
                <h3 className="font-bold text-slate-950">
                  Medicines Prescribed by Doctor
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {record.allMedicines.map((medicine) => (
                  <span
                    key={medicine}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                  >
                    {medicine}
                  </span>
                ))}
              </div>

              {record.allMedicines.length === 0 && (
                <p className="text-sm text-slate-500">
                  No medicines found for this patient.
                </p>
              )}
            </section>
          </div>

          <section className="mt-5 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
              <Stethoscope className="h-4 w-4 text-blue-600" />
              <h3 className="font-bold text-slate-950">
                Consultation History
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-bold">Consultation</th>
                    <th className="px-5 py-3 font-bold">Doctor</th>
                    <th className="px-5 py-3 font-bold">Date</th>
                    <th className="px-5 py-3 font-bold">Duration</th>
                    <th className="px-5 py-3 font-bold">Summary</th>
                    <th className="px-5 py-3 font-bold">Prescription</th>
                    <th className="px-5 py-3 font-bold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {record.consultationHistory.map((item) => (
                    <tr
                      key={`${item.recordId}-${item.consultationId}`}
                      className="border-t border-slate-100"
                    >
                      <td className="px-5 py-4 font-medium text-slate-900">
                        {item.consultationId}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.doctor}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.date}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.duration}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.summaryStatus} />
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.prescriptionStatus} />
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ModalStatCard({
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
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-950">{value}</h3>

          <p className="mt-1 text-xs text-slate-400">{hint}</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}