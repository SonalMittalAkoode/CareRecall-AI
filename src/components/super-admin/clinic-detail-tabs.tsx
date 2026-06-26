"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Database,
  Eye,
  HardDrive,
  MessageCircle,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { StatCard } from "@/components/dashboard/stat-card";
import type { Clinic } from "@/types/clinic";

import {
  StaffDetailsModal,
  type StaffRole,
} from "@/components/modals/staff-details-modal";

const clinicTabs = [
  "Overview",
  "Clinic Admins",
  "Doctors",
  "Receptionists",
  "Patients",
  "Subscriptions",
  "Storage",
] as const;

type ClinicTab = (typeof clinicTabs)[number];

type RecordRow = Record<string, unknown>;

type TableColumn = {
  label: string;
  render: (row: RecordRow) => ReactNode;
};

type ClinicDetailTabsProps = {
  clinic: Clinic;
  clinicAdmins?: unknown[];
  doctors: unknown[];
  receptionists: unknown[];
  patients: unknown[];
  appointments: unknown[];
  consultations: unknown[];
};

type SelectedStaff = {
  role: StaffRole;
  record: RecordRow;
};

export function ClinicDetailTabs({
  clinic,
  clinicAdmins = [],
  doctors = [],
  receptionists = [],
  patients = [],
  appointments = [],
  consultations = [],
}: ClinicDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<ClinicTab>("Overview");
  const [selectedStaff, setSelectedStaff] = useState<SelectedStaff | null>(
    null
  );

  const storagePercentage = useMemo(() => {
    if (!clinic.storageLimit) {
      return 0;
    }

    return Math.min(
      Math.round((clinic.storageUsed / clinic.storageLimit) * 100),
      100
    );
  }, [clinic.storageLimit, clinic.storageUsed]);

  const clinicAdminRows = useMemo(() => {
    if (clinicAdmins.length > 0) {
      return clinicAdmins;
    }

    const clinicRecord = clinic as unknown as Record<string, unknown>;

    const possibleSources = [
      clinicRecord.clinicAdmins,
      clinicRecord.clinicAdmin,
      clinicRecord.admins,
      clinicRecord.admin,
      clinicRecord.owner,
    ];

    for (const source of possibleSources) {
      if (Array.isArray(source)) {
        return source;
      }

      if (
        typeof source === "object" &&
        source !== null &&
        !Array.isArray(source)
      ) {
        return [source];
      }
    }

    const adminName =
      getClinicProperty(clinic, "adminName", "") ||
      getClinicProperty(clinic, "clinicAdminName", "") ||
      getClinicProperty(clinic, "ownerName", "");

    const adminEmail =
      getClinicProperty(clinic, "adminEmail", "") ||
      getClinicProperty(clinic, "clinicAdminEmail", "") ||
      getClinicProperty(clinic, "ownerEmail", "");

    const adminPhone =
      getClinicProperty(clinic, "adminPhone", "") ||
      getClinicProperty(clinic, "clinicAdminPhone", "") ||
      getClinicProperty(clinic, "ownerPhone", "");

    if (adminName || adminEmail || adminPhone) {
      return [
        {
          name: adminName || "Clinic Admin",
          email: adminEmail,
          phone: adminPhone,
          role: "Clinic Admin",
          status: "Active",
        },
      ];
    }

    return [];
  }, [clinic, clinicAdmins]);

  return (
    <div className="space-y-5">
      <ClinicTabsNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === "Overview" && (
        <OverviewSection
          clinic={clinic}
          clinicAdmins={clinicAdminRows}
          doctors={doctors}
          receptionists={receptionists}
          patients={patients}
          appointments={appointments}
          consultations={consultations}
        />
      )}

      {activeTab === "Clinic Admins" && (
        <RecordsTable
          title="Clinic Admins"
          description="Admins responsible for managing this clinic."
          icon={<UserRound className="h-5 w-5" />}
          rows={clinicAdminRows}
          emptyMessage="No clinic admins are assigned to this clinic."
          columns={[
            {
              label: "Admin",
              render: (row) => (
                <PrimaryCell
                  title={getValue(row, [
                    "name",
                    "adminName",
                    "clinicAdminName",
                    "fullName",
                    "userName",
                    "ownerName",
                  ])}
                  subtitle={getValue(row, ["email", "phone"], "")}
                />
              ),
            },
            {
              label: "Contact",
              render: (row) => (
                <div className="space-y-1">
                  <p>{getValue(row, ["email"], "Not available")}</p>

                  {getValue(row, ["phone", "mobile"], "") && (
                    <p className="text-xs text-slate-500">
                      {getValue(row, ["phone", "mobile"], "")}
                    </p>
                  )}
                </div>
              ),
            },
            {
              label: "Access Level",
              render: (row) =>
                getValue(
                  row,
                  ["role", "accessLevel", "designation", "permission"],
                  "Clinic Admin"
                ),
            },
            {
              label: "Status",
              render: (row) => (
                <StatusBadge status={getValue(row, ["status"], "Active")} />
              ),
            },
          ]}
        />
      )}

      {activeTab === "Doctors" && (
        <RecordsTable
          title="Clinic Doctors"
          description="Doctors registered and assigned to this clinic."
          icon={<Stethoscope className="h-5 w-5" />}
          rows={doctors}
          emptyMessage="No doctors are assigned to this clinic."
          columns={[
            {
              label: "Doctor",
              render: (row) => (
                <PrimaryCell
                  title={getValue(row, ["name", "doctorName", "doctor"])}
                  subtitle={getValue(row, ["email", "phone"], "")}
                />
              ),
            },
            {
              label: "Speciality",
              render: (row) =>
                getValue(row, ["specialty", "speciality", "department"]),
            },
            {
              label: "Experience",
              render: (row) =>
                getValue(row, ["experience", "yearsOfExperience"]),
            },
            {
              label: "Status",
              render: (row) => (
                <StatusBadge status={getValue(row, ["status"], "Active")} />
              ),
            },
            {
              label: "Action",
              render: (row) => (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedStaff({
                      role: "Doctor",
                      record: row,
                    })
                  }
                  className="btn-soft inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 text-xs"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </button>
              ),
            },
          ]}
        />
      )}

      {activeTab === "Receptionists" && (
        <RecordsTable
          title="Clinic Receptionists"
          description="Front-desk staff assigned to this clinic."
          icon={<UserRound className="h-5 w-5" />}
          rows={receptionists}
          emptyMessage="No receptionists are assigned to this clinic."
          columns={[
            {
              label: "Receptionist",
              render: (row) => (
                <PrimaryCell
                  title={getValue(row, [
                    "name",
                    "receptionistName",
                    "receptionist",
                  ])}
                  subtitle={getValue(row, ["email", "phone"], "")}
                />
              ),
            },
            {
              label: "Shift",
              render: (row) => getValue(row, ["shift", "workingHours"]),
            },
            {
              label: "Role",
              render: (row) => getValue(row, ["role", "desk", "department"]),
            },
            {
              label: "Status",
              render: (row) => (
                <StatusBadge status={getValue(row, ["status"], "Active")} />
              ),
            },
            {
              label: "Action",
              render: (row) => (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedStaff({
                      role: "Receptionist",
                      record: row,
                    })
                  }
                  className="btn-soft inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 text-xs"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </button>
              ),
            },
          ]}
        />
      )}

      {activeTab === "Patients" && (
        <RecordsTable
          title="Registered Patients"
          description="Patients registered under this clinic."
          icon={<Users className="h-5 w-5" />}
          rows={patients}
          emptyMessage="No patients are registered with this clinic."
          columns={[
            {
              label: "Patient",
              render: (row) => (
                <PrimaryCell
                  title={getValue(row, ["name", "patientName", "patient"])}
                  subtitle={getValue(row, ["phone", "email"], "")}
                />
              ),
            },
            {
              label: "Condition",
              render: (row) =>
                getValue(row, ["condition", "diagnosis", "medicalCondition"]),
            },
            {
              label: "Last Visit",
              render: (row) =>
                getValue(row, ["lastVisit", "appointmentDate", "date"]),
            },
            {
              label: "Status",
              render: (row) => (
                <StatusBadge status={getValue(row, ["status"], "Active")} />
              ),
            },
          ]}
        />
      )}

      {activeTab === "Subscriptions" && <SubscriptionSection clinic={clinic} />}

      {activeTab === "Storage" && (
        <StorageSection
          clinic={clinic}
          storagePercentage={storagePercentage}
        />
      )}

      <StaffDetailsModal
        open={selectedStaff !== null}
        role={selectedStaff?.role ?? "Doctor"}
        record={selectedStaff?.record ?? null}
        onClose={() => setSelectedStaff(null)}
      />
    </div>
  );
}

function ClinicTabsNavigation({
  activeTab,
  onTabChange,
}: {
  activeTab: ClinicTab;
  onTabChange: (tab: ClinicTab) => void;
}) {
  return (
    <div className="card overflow-x-auto p-2">
      <div
        className="flex min-w-max gap-1"
        role="tablist"
        aria-label="Clinic detail sections"
      >
        {clinicTabs.map((tab) => {
          const selected = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onTabChange(tab)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                selected
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OverviewSection({
  clinic,
  clinicAdmins,
  doctors,
  receptionists,
  patients,
  appointments,
  consultations,
}: {
  clinic: Clinic;
  clinicAdmins: unknown[];
  doctors: unknown[];
  receptionists: unknown[];
  patients: unknown[];
  appointments: unknown[];
  consultations: unknown[];
}) {
  return (
    <div className="space-y-5">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard
          label="Total Doctors"
          value={String(clinic.doctorCount)}
          detail="Credentialed staff"
          icon={Stethoscope}
        />

        <StatCard
          label="Total Patients"
          value={clinic.patientCount.toLocaleString("en-IN")}
          detail="Registered patients"
          icon={Users}
        />

        <StatCard
          label="Monthly Appointments"
          value={String(clinic.appointmentCount)}
          detail="This month"
          icon={CalendarDays}
        />

        <StatCard
          label="Completed Consultations"
          value={String(consultations.length)}
          detail="Month to date"
          icon={CheckCircle2}
        />

        <StatCard
          label="WhatsApp Messages"
          value="9,420"
          detail={clinic.whatsappStatus || "Not configured"}
          icon={MessageCircle}
        />

        <StatCard
          label="Storage Used"
          value={`${clinic.storageUsed} GB`}
          detail={`${clinic.storageLimit} GB allocated`}
          icon={Database}
        />
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-xl font-semibold">
            Clinic Operations Snapshot
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current records and operating status for this clinic.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Area</th>
                <th className="px-5 py-3 font-bold">Records</th>
                <th className="px-5 py-3 font-bold">Status</th>
              </tr>
            </thead>

            <tbody>
              {[
                {
                  area: "Clinic Admins",
                  records: clinicAdmins.length,
                  status: "Active",
                },
                {
                  area: "Doctors",
                  records: doctors.length,
                  status: "Active",
                },
                {
                  area: "Receptionists",
                  records: receptionists.length,
                  status: "Active",
                },
                {
                  area: "Patients",
                  records: patients.length,
                  status: "Active",
                },
                {
                  area: "Appointments",
                  records: appointments.length,
                  status: "Confirmed",
                },
                {
                  area: "Consultations",
                  records: consultations.length,
                  status: "Completed",
                },
              ].map((item) => (
                <tr key={item.area} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    {item.area}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.records}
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
  );
}

function RecordsTable({
  title,
  description,
  icon,
  rows,
  columns,
  emptyMessage,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  rows: unknown[];
  columns: TableColumn[];
  emptyMessage: string;
}) {
  return (
    <section className="card overflow-hidden">
      <div className="flex items-start gap-3 border-b border-slate-100 p-5">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700">{icon}</div>

        <div>
          <h2 className="text-xl font-semibold text-slate-950">{title}</h2>

          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  {columns.map((column) => (
                    <th key={column.label} className="px-5 py-3 font-bold">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map((item, index) => {
                  const row = convertToRow(item);

                  return (
                    <tr
                      key={getRowKey(row, index)}
                      className="border-t border-slate-100 transition hover:bg-slate-50/60"
                    >
                      {columns.map((column) => (
                        <td
                          key={column.label}
                          className="px-5 py-4 text-slate-600"
                        >
                          {column.render(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
            Showing {rows.length} records
          </div>
        </>
      )}
    </section>
  );
}

function SubscriptionSection({ clinic }: { clinic: Clinic }) {
  return (
    <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="card p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <CreditCard className="h-6 w-6" />
          </div>

          <div>
            <p className="text-sm text-slate-500">Current subscription</p>
            <h2 className="text-xl font-bold">{clinic.subscriptionPlan}</h2>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <DetailRow
            label="Clinic status"
            value={<StatusBadge status={clinic.status} />}
          />

          <DetailRow label="Billing cycle" value="Monthly" />

          <DetailRow
            label="Started on"
            value={getClinicProperty(clinic, "createdAt", "Not available")}
          />

          <DetailRow
            label="Auto renewal"
            value={<StatusBadge status="Enabled" />}
          />
        </div>

        <button
          type="button"
          className="btn-primary mt-6 w-full px-4 py-2.5 text-sm"
        >
          Manage Subscription
        </button>
      </div>

      <div className="card p-5">
        <h2 className="text-xl font-semibold">Plan Usage</h2>

        <p className="mt-1 text-sm text-slate-500">
          Current clinic usage against its plan limits.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <UsageCard label="Doctors" value={clinic.doctorCount} limit={50} />

          <UsageCard
            label="Patients"
            value={clinic.patientCount}
            limit={5000}
          />

          <UsageCard
            label="Appointments"
            value={clinic.appointmentCount}
            limit={1000}
          />

          <UsageCard
            label="Storage"
            value={clinic.storageUsed}
            limit={clinic.storageLimit}
            suffix=" GB"
          />
        </div>
      </div>
    </section>
  );
}

function StorageSection({
  clinic,
  storagePercentage,
}: {
  clinic: Clinic;
  storagePercentage: number;
}) {
  const availableStorage = Math.max(clinic.storageLimit - clinic.storageUsed, 0);

  return (
    <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="card p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <HardDrive className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">Storage Usage</h2>

            <p className="text-sm text-slate-500">
              Documents, prescriptions, summaries and recordings.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-bold">{clinic.storageUsed} GB</p>

              <p className="mt-1 text-sm text-slate-500">
                of {clinic.storageLimit} GB used
              </p>
            </div>

            <p className="text-xl font-bold text-blue-700">
              {storagePercentage}%
            </p>
          </div>

          <div className="mt-4 h-4 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                storagePercentage >= 90
                  ? "bg-red-500"
                  : storagePercentage >= 75
                    ? "bg-amber-500"
                    : "bg-blue-600"
              }`}
              style={{
                width: `${storagePercentage}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StorageMetric label="Used" value={`${clinic.storageUsed} GB`} />

          <StorageMetric
            label="Available"
            value={`${availableStorage} GB`}
          />

          <StorageMetric
            label="Total Limit"
            value={`${clinic.storageLimit} GB`}
          />
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-xl font-semibold">Storage Distribution</h2>

        <div className="mt-5 space-y-3">
          <StorageDistributionRow
            label="Consultation recordings"
            value="38%"
          />

          <StorageDistributionRow label="Medical documents" value="27%" />

          <StorageDistributionRow label="Prescriptions" value="18%" />

          <StorageDistributionRow label="Patient attachments" value="12%" />

          <StorageDistributionRow label="Other files" value="5%" />
        </div>

        <button
          type="button"
          className="btn-muted mt-5 w-full px-4 py-2.5 text-sm"
        >
          Manage Storage
        </button>
      </div>
    </section>
  );
}

function PrimaryCell({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <p className="font-semibold text-slate-900">{title}</p>

      {subtitle && subtitle !== "Not available" && (
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      )}
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
      <p className="text-sm text-slate-500">{label}</p>

      <div className="text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

function UsageCard({
  label,
  value,
  limit,
  suffix = "",
}: {
  label: string;
  value: number;
  limit: number;
  suffix?: string;
}) {
  const percentage =
    limit > 0 ? Math.min(Math.round((value / limit) * 100), 100) : 0;

  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>

        <p className="text-xs font-bold text-blue-700">{percentage}%</p>
      </div>

      <p className="mt-2 text-xl font-bold">
        {value.toLocaleString("en-IN")}
        {suffix}

        <span className="text-sm font-medium text-slate-400">
          {" "}
          / {limit.toLocaleString("en-IN")}
          {suffix}
        </span>
      </p>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

function StorageMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>

      <p className="mt-2 text-xl font-bold">{value}</p>
    </div>
  );
}

function StorageDistributionRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
      <p className="text-sm font-medium text-slate-700">{label}</p>

      <p className="text-sm font-bold text-blue-700">{value}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
      <div className="rounded-full bg-blue-50 p-4 text-blue-700">
        <Database className="h-7 w-7" />
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">No records found</h3>

      <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>
    </div>
  );
}

function convertToRow(item: unknown): RecordRow {
  if (typeof item === "object" && item !== null && !Array.isArray(item)) {
    return item as RecordRow;
  }

  return {};
}

function getValue(
  row: RecordRow,
  keys: string[],
  fallback = "Not available"
): string {
  for (const key of keys) {
    const value = row[key];

    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value);
    }
  }

  return fallback;
}

function getRowKey(row: RecordRow, index: number): string {
  return getValue(
    row,
    [
      "id",
      "_id",
      "adminId",
      "clinicAdminId",
      "userId",
      "doctorId",
      "patientId",
      "appointmentId",
      "consultationId",
    ],
    `record-${index}`
  );
}

function getClinicProperty(
  clinic: Clinic,
  key: string,
  fallback: string
): string {
  const clinicRecord = clinic as unknown as Record<string, unknown>;
  const value = clinicRecord[key];

  return value !== undefined && value !== null && String(value).trim()
    ? String(value)
    : fallback;
}