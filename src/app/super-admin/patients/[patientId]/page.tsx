import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, UserRound, Users } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { globalPatients } from "@/mocks/platform-analytics";

export default async function PatientDetailPage({ params }: { params: Promise<{ patientId: string }> }) {
  const { patientId } = await params;
  const patient = globalPatients.find((row) => row.id === patientId);
  if (!patient) notFound();

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2"><h1 className="text-[28px] font-bold">{patient.name}</h1><StatusBadge status={patient.status} /></div>
            <p className="mt-1 text-sm text-slate-500">{patient.id} - {patient.clinic}</p>
          </div>
          <Link href={`/super-admin/clinics/${patient.clinicId}`} className="btn-soft px-4 py-2 text-sm">View Clinic</Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Clinic" value={patient.clinic.split(" ")[0]} detail={patient.city} icon={Users} />
        <StatCard label="Assigned Doctor" value={patient.assignedDoctor.split(" ").slice(0, 2).join(" ")} detail="Primary care owner" icon={UserRound} />
        <StatCard label="Appointments" value={String(patient.appointments)} detail={`Last visit ${patient.lastVisit}`} icon={CalendarDays} />
      </section>
      <div className="card p-5"><h2 className="text-xl font-semibold">Clinic information</h2><p className="mt-2 text-sm leading-6 text-slate-600">Super Admin patient access is intentionally limited to platform and clinic context. Detailed medical content remains read-only and is not editable here.</p></div>
    </div>
  );
}

export function generateStaticParams() {
  return globalPatients.map((patient) => ({ patientId: patient.id }));
}
