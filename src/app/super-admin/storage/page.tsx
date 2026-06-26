"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Database, Eye, MoreHorizontal, PlusCircle } from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import { StorageUsageCard } from "@/components/super-admin/storage-usage-card";
import { IncreaseStorageLimitModal } from "@/components/modals/increase-storage-limit-modal";

import { clinics as initialClinics } from "@/mocks/clinics";

type Clinic = (typeof initialClinics)[number];

export default function StoragePage() {
  const router = useRouter();

  const [clinics, setClinics] = useState<Clinic[]>(initialClinics);
  const [toast, setToast] = useState("");
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const allocated = useMemo(() => {
    return clinics.reduce((sum, clinic) => sum + clinic.storageLimit, 0);
  }, [clinics]);

  const used = useMemo(() => {
    return clinics.reduce((sum, clinic) => sum + clinic.storageUsed, 0);
  }, [clinics]);

  const summary = [
    ["Total Storage Allocated", `${allocated} GB`],
    ["Total Storage Used", `${used} GB`],
    ["Available Storage", `${allocated - used} GB`],
  ];

  const handleViewDetails = (clinicId: string) => {
    setOpenMenuId(null);
    router.push(`/super-admin/clinics/${clinicId}`);
  };

  const handleOpenIncreaseLimitModal = (clinic: Clinic) => {
    setOpenMenuId(null);
    setSelectedClinic(clinic);
  };

  const handleIncreaseLimit = (increaseBy: number) => {
    if (!selectedClinic) return;

    setClinics((currentClinics) =>
      currentClinics.map((clinic) => {
        if (clinic.id === selectedClinic.id) {
          return {
            ...clinic,
            storageLimit: clinic.storageLimit + increaseBy,
          };
        }

        return clinic;
      })
    );

    setToast(
      `${selectedClinic.name} storage limit increased by ${increaseBy} GB`
    );

    setSelectedClinic(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[28px] font-bold">Storage Usage</h1>

        <p className="mt-1 text-sm text-slate-500">
          Platform-wide and clinic-wise storage monitoring.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {summary.map(([label, value]) => (
          <article key={label} className="card p-4">
            <div className="w-fit rounded-lg bg-blue-50 p-2 text-blue-700">
              <Database className="h-5 w-5" />
            </div>

            <p className="mt-3 text-sm text-slate-500">{label}</p>

            <p className="mt-1 text-2xl font-bold">{value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {clinics.map((clinic) => (
          <StorageUsageCard key={clinic.id} clinic={clinic} />
        ))}
      </section>

      <div className="card overflow-visible">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Clinic</th>
                <th className="px-5 py-3 font-bold">Plan</th>
                <th className="px-5 py-3 font-bold">Allocated Storage</th>
                <th className="px-5 py-3 font-bold">Used Storage</th>
                <th className="px-5 py-3 font-bold">Usage Percentage</th>
                <th className="px-5 py-3 font-bold">Last Backup</th>
                <th className="px-5 py-3 font-bold">Storage Status</th>
                <th className="px-5 py-3 text-center font-bold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {clinics.map((clinic, index) => {
                const percent = Math.round(
                  (clinic.storageUsed / clinic.storageLimit) * 100
                );

                const status =
                  percent >= 90
                    ? "Critical"
                    : percent >= 75
                    ? "Warning"
                    : "Healthy";

                return (
                  <tr
                    key={clinic.id}
                    className="border-t border-slate-100 align-middle"
                  >
                    <td className="px-5 py-4 font-semibold">{clinic.name}</td>

                    <td className="px-5 py-4">{clinic.subscriptionPlan}</td>

                    <td className="px-5 py-4">{clinic.storageLimit} GB</td>

                    <td className="px-5 py-4">{clinic.storageUsed} GB</td>

                    <td className="px-5 py-4">{percent}%</td>

                    <td className="px-5 py-4">{16 - (index % 3)} Jun 2026</td>

                    <td className="px-5 py-4">
                      <StatusBadge status={status} />
                    </td>

                    <td className="relative px-5 py-4 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((current) =>
                            current === clinic.id ? null : clinic.id
                          )
                        }
                        className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <MoreHorizontal className="h-5 w-5" />
                      </button>

                      {openMenuId === clinic.id && (
                        <>
                          <button
                            type="button"
                            aria-label="Close action menu"
                            onClick={() => setOpenMenuId(null)}
                            className="fixed inset-0 z-10 cursor-default"
                          />

                          <div className="absolute right-5 top-14 z-20 w-48 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 text-left shadow-xl">
                            <button
                              type="button"
                              onClick={() => handleViewDetails(clinic.id)}
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <Eye className="h-4 w-4 text-slate-500" />
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleOpenIncreaseLimitModal(clinic)
                              }
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <PlusCircle className="h-4 w-4 text-slate-500" />
                              Increase Limit
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <IncreaseStorageLimitModal
        open={selectedClinic !== null}
        clinicName={selectedClinic?.name ?? ""}
        currentLimit={selectedClinic?.storageLimit ?? 0}
        usedStorage={selectedClinic?.storageUsed ?? 0}
        onClose={() => setSelectedClinic(null)}
        onConfirm={handleIncreaseLimit}
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}