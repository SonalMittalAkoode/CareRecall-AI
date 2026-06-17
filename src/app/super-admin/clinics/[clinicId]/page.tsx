import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, Database, MessageCircle, Stethoscope, Users } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { ClinicProfileHeader } from "@/components/super-admin/clinic-profile-header";
import { StorageUsageCard } from "@/components/super-admin/storage-usage-card";
import { clinicById, clinics } from "@/mocks/clinics";
import { platformActivity } from "@/mocks/platform-activity";
import { globalAppointments, globalConsultations, globalDoctors, globalPatients, globalReceptionists } from "@/mocks/platform-analytics";

export default async function ClinicDetailPage({ params }: { params: Promise<{ clinicId: string }> }) {
  const { clinicId } = await params;
  const clinic = clinicById(clinicId);
  if (!clinic) notFound();

  const tabs = ["Overview", "Doctors", "Receptionists", "Patients", "Appointments", "Consultations", "Subscriptions", "Storage", "Activity"];
  const doctors = globalDoctors.filter((row) => row.clinicId === clinic.id);
  const receptionists = globalReceptionists.filter((row) => row.clinicId === clinic.id);
  const patients = globalPatients.filter((row) => row.clinicId === clinic.id);
  const appointments = globalAppointments.filter((row) => row.clinicId === clinic.id);
  const consultations = globalConsultations.filter((row) => row.clinicId === clinic.id);

  return (
    <div className="space-y-5">
      <ClinicProfileHeader clinic={clinic} />
      <div className="card flex gap-2 overflow-x-auto p-2">
        {tabs.map((tab) => <button key={tab} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700">{tab}</button>)}
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Total Doctors" value={String(clinic.doctorCount)} detail="Credentialed staff" icon={Stethoscope} />
        <StatCard label="Total Patients" value={clinic.patientCount.toLocaleString("en-IN")} detail="Registered patients" icon={Users} />
        <StatCard label="Monthly Appointments" value={String(clinic.appointmentCount)} detail="This month" icon={CalendarDays} />
        <StatCard label="Completed Consultations" value={String(consultations.length * 24)} detail="Month to date" icon={CheckCircle2} />
        <StatCard label="WhatsApp Messages" value="9,420" detail={clinic.whatsappStatus} icon={MessageCircle} />
        <StatCard label="Storage Used" value={`${clinic.storageUsed} GB`} detail={`${clinic.storageLimit} GB allocated`} icon={Database} />
      </section>
      <section className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="card overflow-hidden">
          <div className="border-b border-slate-100 p-5"><h2 className="text-xl font-semibold">Clinic operations snapshot</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Area", "Records", "Status"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead>
              <tbody>
                {[
                  ["Doctors", doctors.length, "Active"],
                  ["Receptionists", receptionists.length, "Active"],
                  ["Patients", patients.length, "Active"],
                  ["Appointments", appointments.length, "Confirmed"],
                ].map(([area, count, status]) => <tr key={area} className="border-t border-slate-100"><td className="px-5 py-4 font-semibold">{area}</td><td className="px-5 py-4">{count}</td><td className="px-5 py-4"><StatusBadge status={String(status)} /></td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
        <StorageUsageCard clinic={clinic} />
      </section>
      <div className="card p-5">
        <h2 className="text-xl font-semibold">Recent activity</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {platformActivity.filter((activity) => activity.clinic === clinic.name).slice(0, 6).map((activity) => <div key={activity.id} className="rounded-lg bg-slate-50 p-3"><p className="font-semibold">{activity.activity}</p><p className="text-sm text-slate-500">{activity.timestamp}</p></div>)}
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return clinics.map((clinic) => ({ clinicId: clinic.id }));
}
