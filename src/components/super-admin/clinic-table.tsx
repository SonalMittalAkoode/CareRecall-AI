"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Eye,
  MoreHorizontal,
  Pencil,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";
import {
  ClinicStatusAction,
  ClinicStatusModal,
} from "@/components/modals/clinic-status-modal";
import {
  EditClinicFormData,
  EditClinicModal,
} from "@/components/modals/edit-clinic-modal";
import { Clinic } from "@/types/clinic";

type PendingStatusChange = {
  clinic: Clinic;
  action: ClinicStatusAction;
};

export function ClinicTable({
  clinics,
}: {
  clinics: Clinic[];
}) {
  const [rows, setRows] = useState(clinics);
  const [toast, setToast] = useState("");

  const [openMenuId, setOpenMenuId] = useState<
    string | null
  >(null);

  const [
    pendingStatusChange,
    setPendingStatusChange,
  ] = useState<PendingStatusChange | null>(null);

  const [editingClinic, setEditingClinic] =
    useState<Clinic | null>(null);

  const totals = useMemo(() => {
    return rows.reduce(
      (sum, clinic) => sum + clinic.patientCount,
      0
    );
  }, [rows]);

  const openStatusModal = (clinic: Clinic) => {
    setOpenMenuId(null);

    setPendingStatusChange({
      clinic,
      action:
        clinic.status === "Suspended"
          ? "activate"
          : "suspend",
    });
  };

  const openEditModal = (clinic: Clinic) => {
    setOpenMenuId(null);
    setEditingClinic(clinic);
  };

  const saveEditedClinic = (
    data: EditClinicFormData
  ) => {
    if (!editingClinic) {
      return;
    }

    setRows((current) =>
      current.map((clinic) =>
        clinic.id === editingClinic.id
          ? {
              ...clinic,
              ...data,
              subscriptionPlan:
                data.subscriptionPlan as Clinic["subscriptionPlan"],
            }
          : clinic
      )
    );

    setToast(
      `${data.name} details updated successfully`
    );

    setEditingClinic(null);
  };

  const confirmStatusChange = (reason: string) => {
    if (!pendingStatusChange) {
      return;
    }

    const { clinic, action } =
      pendingStatusChange;

    const nextStatus: Clinic["status"] =
      action === "activate"
        ? "Active"
        : "Suspended";

    setRows((current) =>
      current.map((item) =>
        item.id === clinic.id
          ? {
              ...item,
              status: nextStatus,
            }
          : item
      )
    );

    if (action === "suspend") {
      setToast(
        `${clinic.name} suspended. Reason: ${reason}`
      );
    } else {
      setToast(
        `${clinic.name} activated successfully`
      );
    }

    setPendingStatusChange(null);
  };

  return (
    <>
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-1 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold">
              Clinic directory
            </h2>

            <p className="text-sm text-slate-500">
              {rows.length} clinics,{" "}
              {totals.toLocaleString("en-IN")} patients
              monitored
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {[
                  "Clinic",
                  "Clinic ID",
                  "Location",
                  "Clinic Admin",
                  "Doctors",
                  "Patients",
                  "Subscription",
                  "Storage Used",
                  "Status",
                  "Actions",
                ].map((heading) => (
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
              {rows.map((clinic) => (
                <tr
                  key={clinic.id}
                  className="border-t border-slate-100 align-middle transition hover:bg-slate-50/60"
                >
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-slate-950">
                        {clinic.name}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        {clinic.type}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {clinic.id}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {clinic.city}, {clinic.state}
                  </td>

                  <td className="px-5 py-4">
                    {clinic.adminName}
                  </td>

                  <td className="px-5 py-4">
                    {clinic.doctorCount}
                  </td>

                  <td className="px-5 py-4">
                    {clinic.patientCount.toLocaleString(
                      "en-IN"
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge
                      status={clinic.subscriptionPlan}
                    />
                  </td>

                  <td className="px-5 py-4">
                    {clinic.storageUsed} /{" "}
                    {clinic.storageLimit} GB
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge
                      status={clinic.status}
                    />
                  </td>

                  <td className="px-5 py-4">
                    <ClinicActionsMenu
                      clinic={clinic}
                      open={openMenuId === clinic.id}
                      onToggle={() =>
                        setOpenMenuId((current) =>
                          current === clinic.id
                            ? null
                            : clinic.id
                        )
                      }
                      onClose={() =>
                        setOpenMenuId(null)
                      }
                      onEdit={() =>
                        openEditModal(clinic)
                      }
                      onStatusChange={() =>
                        openStatusModal(clinic)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EditClinicModal
        open={Boolean(editingClinic)}
        clinic={editingClinic}
        onClose={() => setEditingClinic(null)}
        onSave={saveEditedClinic}
      />

      <ClinicStatusModal
        open={Boolean(pendingStatusChange)}
        clinicName={
          pendingStatusChange?.clinic.name ?? ""
        }
        action={
          pendingStatusChange?.action ?? "suspend"
        }
        onClose={() =>
          setPendingStatusChange(null)
        }
        onConfirm={confirmStatusChange}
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

type ClinicActionsMenuProps = {
  clinic: Clinic;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onEdit: () => void;
  onStatusChange: () => void;
};

function ClinicActionsMenu({
  clinic,
  open,
  onToggle,
  onClose,
  onEdit,
  onStatusChange,
}: ClinicActionsMenuProps) {
  const buttonRef =
    useRef<HTMLButtonElement>(null);

  const menuRef =
    useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });

  const isSuspended =
    clinic.status === "Suspended";

  useEffect(() => {
    if (!open) {
      return;
    }

    const updatePosition = () => {
      const button = buttonRef.current;

      if (!button) {
        return;
      }

      const rect =
        button.getBoundingClientRect();

      const menuWidth = 190;
      const menuHeight = 150;
      const pagePadding = 12;

      const spaceBelow =
        window.innerHeight - rect.bottom;

      const top =
        spaceBelow < menuHeight
          ? rect.top - menuHeight - 8
          : rect.bottom + 8;

      const left = Math.min(
        Math.max(
          pagePadding,
          rect.right - menuWidth
        ),
        window.innerWidth -
          menuWidth -
          pagePadding
      );

      setPosition({
        top: Math.max(pagePadding, top),
        left,
      });
    };

    const handleOutsideClick = (
      event: MouseEvent
    ) => {
      const target = event.target as Node;

      if (
        !buttonRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        onClose();
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    updatePosition();

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    window.addEventListener(
      "resize",
      updatePosition
    );

    window.addEventListener(
      "scroll",
      updatePosition,
      true
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener(
        "resize",
        updatePosition
      );

      window.removeEventListener(
        "scroll",
        updatePosition,
        true
      );
    };
  }, [open, onClose]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-slate-600 transition ${
          open
            ? "border-blue-200 bg-blue-50 text-blue-700"
            : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        }`}
        aria-label={`Open actions for ${clinic.name}`}
        aria-expanded={open}
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              top: position.top,
              left: position.left,
            }}
            className="fixed z-[110] w-[190px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
          >
            <Link
              href={`/super-admin/clinics/${clinic.id}`}
              onClick={onClose}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <Eye className="h-4 w-4" />
              View Clinic
            </Link>

            <button
              type="button"
              onClick={onEdit}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <Pencil className="h-4 w-4" />
              Edit Clinic
            </button>

            <div className="my-1 border-t border-slate-100" />

            <button
              type="button"
              onClick={onStatusChange}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                isSuspended
                  ? "text-emerald-700 hover:bg-emerald-50"
                  : "text-red-700 hover:bg-red-50"
              }`}
            >
              {isSuspended ? (
                <ShieldCheck className="h-4 w-4" />
              ) : (
                <ShieldAlert className="h-4 w-4" />
              )}

              {isSuspended
                ? "Activate Clinic"
                : "Suspend Clinic"}
            </button>
          </div>,
          document.body
        )}
    </>
  );
}