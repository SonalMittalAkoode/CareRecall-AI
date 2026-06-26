"use client";

import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";

import { Toast } from "@/components/common/toast";
import {
  AddClinicModal,
  NewClinicData,
} from "@/components/modals/add-clinic-modal";
import {
  ClinicFilters,
  ClinicFiltersModal,
  EMPTY_CLINIC_FILTERS,
} from "@/components/modals/clinic-filters-modal";
import { ClinicFilterBar } from "@/components/super-admin/clinic-filter-bar";
import { ClinicTable } from "@/components/super-admin/clinic-table";

import { clinics as initialClinics } from "@/mocks/clinics";
import { Clinic } from "@/types/clinic";

export default function SuperAdminClinicsPage() {
  const [search, setSearch] = useState("");

  const [clinics, setClinics] =
    useState<Clinic[]>(initialClinics);

  const [filters, setFilters] =
    useState<ClinicFilters>(
      EMPTY_CLINIC_FILTERS
    );

  const [isFiltersOpen, setIsFiltersOpen] =
    useState(false);

  const [isAddClinicOpen, setIsAddClinicOpen] =
    useState(false);

  const [toast, setToast] = useState("");

  const activeFilterCount = Object.values(
    filters
  ).filter(Boolean).length;

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return clinics.filter((clinic) => {
      const searchableValues = [
        clinic.id,
        clinic.name,
        clinic.type,
        clinic.city,
        clinic.state,
        clinic.adminName,
        clinic.subscriptionPlan,
        clinic.status,
        clinic.doctorCount,
        clinic.patientCount,
      ];

      const matchesSearch =
        !query ||
        searchableValues.some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesCity =
        !filters.city ||
        clinic.city === filters.city;

      const matchesState =
        !filters.state ||
        clinic.state === filters.state;

      const matchesPlan =
        !filters.plan ||
        String(clinic.subscriptionPlan) ===
          filters.plan;

      const matchesStatus =
        !filters.status ||
        String(clinic.status) === filters.status;

      const clinicWhatsappStatus =
        getClinicWhatsappStatus(clinic);

      const matchesWhatsapp =
        !filters.whatsappStatus ||
        clinicWhatsappStatus ===
          filters.whatsappStatus;

      const clinicStorageStatus =
        getClinicStorageStatus(clinic);

      const matchesStorage =
        !filters.storageStatus ||
        clinicStorageStatus ===
          filters.storageStatus;

      return (
        matchesSearch &&
        matchesCity &&
        matchesState &&
        matchesPlan &&
        matchesStatus &&
        matchesWhatsapp &&
        matchesStorage
      );
    });
  }, [clinics, search, filters]);

  const handleAddClinic = (
    clinicData: NewClinicData
  ) => {
    const generatedClinicId = `clinic-${String(
      clinics.length + 1
    ).padStart(3, "0")}`;

    const status: Clinic["status"] =
      clinicData.accountStatus ===
      "Pending Approval"
        ? "Pending"
        : "Active";

    const newClinic: Clinic = {
      ...initialClinics[0],

      id:
        clinicData.clinicCode.trim() ||
        generatedClinicId,

      name: clinicData.clinicName,

      logo: getClinicInitials(
        clinicData.clinicName
      ),

      city: clinicData.city,
      state: clinicData.state,
      adminName: clinicData.adminName,

      subscriptionPlan:
        clinicData.subscriptionPlan as Clinic["subscriptionPlan"],

      status,
      doctorCount: 0,
      patientCount: 0,
      storageUsed: 0,

      createdAt: new Intl.DateTimeFormat(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ).format(new Date()),
    };

    setClinics((current) => [
      newClinic,
      ...current,
    ]);

    setIsAddClinicOpen(false);

    setToast(
      `${clinicData.clinicName} added successfully`
    );
  };

  const handleExportClinics = () => {
    const exportRows = [
      [
        "Clinic ID",
        "Clinic Name",
        "Location",
        "Administrator",
        "Doctors",
        "Patients",
        "Subscription",
        "Storage Used",
        "Storage Limit",
        "Status",
      ],

      ...rows.map((clinic) => [
        clinic.id,
        clinic.name,
        `${clinic.city}, ${clinic.state}`,
        clinic.adminName,
        clinic.doctorCount,
        clinic.patientCount,
        clinic.subscriptionPlan,
        clinic.storageUsed,
        clinic.storageLimit,
        clinic.status,
      ]),
    ];

    const csvContent = exportRows
      .map((row) =>
        row
          .map((cell) => {
            const value = String(cell ?? "");

            return `"${value.replace(
              /"/g,
              '""'
            )}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const downloadUrl =
      URL.createObjectURL(blob);

    const anchor =
      document.createElement("a");

    anchor.href = downloadUrl;
    anchor.download =
      "carerecall-clinic-directory.csv";

    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    URL.revokeObjectURL(downloadUrl);

    setToast(
      `${rows.length} clinic records exported`
    );
  };

  const clearFilters = () => {
    setFilters(EMPTY_CLINIC_FILTERS);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[28px] font-bold">
            Clinics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage all registered CareRecall AI
            clinics and operating status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              setIsAddClinicOpen(true)
            }
            className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            <Plus className="h-4 w-4" />
            Add Clinic
          </button>

          <button
            type="button"
            onClick={handleExportClinics}
            className="btn-muted inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            <Download className="h-4 w-4" />
            Export List
          </button>
        </div>
      </div>

      <ClinicFilterBar
        search={search}
        onSearch={setSearch}
        onOpenFilters={() =>
          setIsFiltersOpen(true)
        }
        activeFilterCount={activeFilterCount}
        onClearFilters={clearFilters}
      />

      <div className="flex items-center justify-between text-sm text-slate-500">
        <p>
          Showing{" "}
          <span className="font-semibold text-slate-800">
            {rows.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-800">
            {clinics.length}
          </span>{" "}
          clinics
        </p>

        {(search || activeFilterCount > 0) && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              clearFilters();
            }}
            className="font-semibold text-blue-600 transition hover:text-blue-700"
          >
            Reset search and filters
          </button>
        )}
      </div>

      <ClinicTable clinics={rows} />

      <ClinicFiltersModal
        open={isFiltersOpen}
        clinics={clinics}
        filters={filters}
        onClose={() =>
          setIsFiltersOpen(false)
        }
        onApply={setFilters}
      />

      <AddClinicModal
        open={isAddClinicOpen}
        onClose={() =>
          setIsAddClinicOpen(false)
        }
        onSubmit={handleAddClinic}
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

function getClinicInitials(
  clinicName: string
) {
  const initials = clinicName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) =>
      word.charAt(0).toUpperCase()
    )
    .join("");

  return initials || "CL";
}

function getClinicWhatsappStatus(
  clinic: Clinic
) {
  const clinicData =
    clinic as unknown as Record<string, unknown>;

  return String(
    clinicData.whatsappStatus ??
      clinicData.whatsAppStatus ??
      clinicData.whatsappConnectionStatus ??
      "Not configured"
  );
}

function getClinicStorageStatus(
  clinic: Clinic
) {
  if (clinic.storageLimit <= 0) {
    return "Limit reached";
  }

  const percentage =
    (clinic.storageUsed /
      clinic.storageLimit) *
    100;

  if (percentage >= 100) {
    return "Limit reached";
  }

  if (percentage >= 80) {
    return "Near limit";
  }

  return "Normal";
}