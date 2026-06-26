"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Bell,
  Building2,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Database,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

import { Toast } from "@/components/common/toast";
import { WelcomeBanner } from "@/components/dashboard/welcome-banner";
import {
  AddClinicModal,
  NewClinicData,
} from "@/components/modals/add-clinic-modal";
import {
  PlatformReportPeriod,
  ViewPlatformReportsModal,
} from "@/components/modals/view-platform-reports-modal";
import { ClinicTable } from "@/components/super-admin/clinic-table";
import { PlatformStats } from "@/components/super-admin/platform-stats";
import { SubscriptionOverview } from "@/components/super-admin/subscription-overview";

import { clinics } from "@/mocks/clinics";
import {
  platformGrowth,
  platformStats,
} from "@/mocks/platform-analytics";

const icons = [
  Building2,
  ShieldCheck,
  Stethoscope,
  Users,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Bell,
  Database,
  MessageCircle,
  ShieldAlert,
  Bell,
];

export default function SuperAdminDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState("");
  const [isAddClinicOpen, setIsAddClinicOpen] =
    useState(false);
  const [
    isPlatformReportsOpen,
    setIsPlatformReportsOpen,
  ] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleAddClinic = (clinic: NewClinicData) => {
    setToast(
      `${clinic.clinicName} clinic form submitted successfully`
    );
  };

  const handleExportReport = (
    period: PlatformReportPeriod
  ) => {
    const reportRows = [
      ["CareRecall AI Platform Report"],
      ["Report period", period],
      [],
      ["Metric", "Value"],
      ["Total clinics", "48"],
      ["Active clinics", "42"],
      ["Total doctors", "316"],
      ["Total patients", "28,450"],
      ["Total appointments", "18,240"],
      ["Completed consultations", "12,840"],
      ["WhatsApp messages", "86,420"],
      ["Platform uptime", "99.9%"],
      [],
      [
        "Clinic",
        "Appointments",
        "Consultations",
        "Performance",
      ],
      [
        "CarePlus Multispeciality",
        "1,284",
        "1,108",
        "Excellent",
      ],
      [
        "Medistar Clinic",
        "1,042",
        "896",
        "Excellent",
      ],
      [
        "HealthFirst Centre",
        "872",
        "741",
        "Good",
      ],
      [
        "City Care Clinic",
        "694",
        "562",
        "Good",
      ],
    ];

    const csvContent = reportRows
      .map((row) =>
        row
          .map((cell) => {
            const value = String(cell ?? "");

            return `"${value.replace(/"/g, '""')}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const downloadUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = downloadUrl;
    anchor.download = `carerecall-platform-report-${period
      .toLowerCase()
      .replace(/\s+/g, "-")}.csv`;

    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    URL.revokeObjectURL(downloadUrl);

    setToast(`${period} platform report downloaded`);
  };

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title="Good morning, Admin"
        subtitle="Monitor all CareRecall AI clinics, users and platform operations from one place."
        actions={
          <>
            <button
              type="button"
              onClick={() => setIsAddClinicOpen(true)}
              className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
            >
              Add Clinic
            </button>

            <button
              type="button"
              onClick={() =>
                setIsPlatformReportsOpen(true)
              }
              className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
            >
              View Platform Reports
            </button>

            <Link
              href="/super-admin/subscriptions"
              className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
            >
              Manage Subscriptions
            </Link>
          </>
        }
      />

      <PlatformStats
        stats={platformStats}
        icons={icons}
      />

      {/* Platform growth and subscription overview */}
      <section className="grid items-stretch gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="card min-w-0 p-5">
          <h2 className="text-xl font-semibold">
            Platform growth
          </h2>

          <div className="mt-4 h-80 min-w-0">
            {mounted ? (
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <AreaChart data={platformGrowth}>
                  <CartesianGrid stroke="#edf2f7" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="patients"
                    stroke="#2563eb"
                    fill="#dbeafe"
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="doctors"
                    stroke="#16a34a"
                    fill="#dcfce7"
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="clinics"
                    stroke="#0f4c75"
                    fill="#bae6fd"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-lg bg-slate-50" />
            )}
          </div>
        </div>

        <SubscriptionOverview />
      </section>

      <ClinicTable clinics={clinics.slice(0, 6)} />

      <AddClinicModal
        open={isAddClinicOpen}
        onClose={() => setIsAddClinicOpen(false)}
        onSubmit={handleAddClinic}
      />

      <ViewPlatformReportsModal
        open={isPlatformReportsOpen}
        onClose={() =>
          setIsPlatformReportsOpen(false)
        }
        onExport={handleExportReport}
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