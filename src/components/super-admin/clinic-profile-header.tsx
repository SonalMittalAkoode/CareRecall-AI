"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Building2 } from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import {
  EditClinicFormData,
  EditClinicModal,
} from "@/components/modals/edit-clinic-modal";
import {
  ClinicStatusAction,
  ClinicStatusModal,
} from "@/components/modals/clinic-status-modal";
import { Clinic } from "@/types/clinic";

type ClinicProfileHeaderProps = {
  clinic: Clinic;
  onClinicUpdate?: (updatedClinic: Clinic) => void;
};

export function ClinicProfileHeader({
  clinic,
  onClinicUpdate,
}: ClinicProfileHeaderProps) {
  const [currentClinic, setCurrentClinic] =
    useState<Clinic>(clinic);

  const [isEditModalOpen, setIsEditModalOpen] =
    useState(false);

  const [statusAction, setStatusAction] =
    useState<ClinicStatusAction | null>(null);

  const [toast, setToast] = useState("");

  useEffect(() => {
    setCurrentClinic(clinic);
  }, [clinic]);

  const storagePercent =
    currentClinic.storageLimit > 0
      ? Math.round(
          (currentClinic.storageUsed /
            currentClinic.storageLimit) *
            100
        )
      : 0;

  const isSuspended =
    currentClinic.status === "Suspended";

  const updateClinic = (updatedClinic: Clinic) => {
    setCurrentClinic(updatedClinic);
    onClinicUpdate?.(updatedClinic);
  };

  const handleEditSave = (
    data: EditClinicFormData
  ) => {
    const updatedClinic: Clinic = {
      ...currentClinic,
      ...data,
      subscriptionPlan:
        data.subscriptionPlan as Clinic["subscriptionPlan"],
    };

    updateClinic(updatedClinic);
    setIsEditModalOpen(false);

    setToast(
      `${updatedClinic.name} details updated successfully`
    );
  };

  const handleStatusConfirm = (reason: string) => {
    if (!statusAction) {
      return;
    }

    const nextStatus: Clinic["status"] =
      statusAction === "activate"
        ? "Active"
        : "Suspended";

    const updatedClinic: Clinic = {
      ...currentClinic,
      status: nextStatus,
    };

    updateClinic(updatedClinic);
    setStatusAction(null);

    if (statusAction === "suspend") {
      setToast(
        reason
          ? `${currentClinic.name} suspended. Reason: ${reason}`
          : `${currentClinic.name} suspended successfully`
      );
    } else {
      setToast(
        `${currentClinic.name} activated successfully`
      );
    }
  };

  const openStatusModal = () => {
    setStatusAction(
      isSuspended ? "activate" : "suspend"
    );
  };

  return (
    <>
      <section className="card p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Building2 className="h-8 w-8" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[28px] font-bold text-slate-950">
                  {currentClinic.name}
                </h1>

                <StatusBadge
                  status={currentClinic.status}
                />
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {currentClinic.id} -{" "}
                {currentClinic.city},{" "}
                {currentClinic.state}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge
                  status={
                    currentClinic.subscriptionPlan
                  }
                />

                

                <StatusBadge
                  status={`${storagePercent}% storage`}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                setIsEditModalOpen(true)
              }
              className="btn-muted px-4 py-2 text-sm"
            >
              Edit Clinic
            </button>

            <button
              type="button"
              onClick={openStatusModal}
              className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
                isSuspended
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
              }`}
            >
              {isSuspended
                ? "Activate Clinic"
                : "Suspend Clinic"}
            </button>

            
          </div>
        </div>
      </section>

      <EditClinicModal
        open={isEditModalOpen}
        clinic={currentClinic}
        onClose={() =>
          setIsEditModalOpen(false)
        }
        onSave={handleEditSave}
      />

      <ClinicStatusModal
        open={statusAction !== null}
        clinicName={currentClinic.name}
        action={statusAction ?? "suspend"}
        onClose={() => setStatusAction(null)}
        onConfirm={handleStatusConfirm}
      />

      {toast && (
        <Toast
          message={toast}
          onClose={() => setToast("")}
        />
      )}
    </>
  );
}