import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Stethoscope, Users } from "lucide-react";
import { StatusBadge } from "@/components/common/status-badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { globalDoctors } from "@/mocks/platform-analytics";

export default async function DoctorDetailPage({ params }: { params: Promise<{ doctorId: string }> }) {
  const { doctorId } = await params;
  const doctor = globalDoctors.find((row) => row.id === doctorId);
  if (!doctor) notFound();

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2"><h1 className="text-[28px] font-bold">{doctor.name}</h1><StatusBadge status={doctor.status} /></div>
            <p className="mt-1 text-sm text-slate-500">{doctor.id} - {doctor.specialization} - {doctor.clinic}</p>
          </div>
          <Link href={`/super-admin/clinics/${doctor.clinicId}`} className="btn-soft px-4 py-2 text-sm">View Clinic</Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Patients" value={String(doctor.patients)} detail="Across clinic records" icon={Users} />
        <StatCard label="Appointments" value={String(doctor.appointments)} detail="Today" icon={CalendarDays} />
        <StatCard label="Availability" value={doctor.availability} detail={doctor.experience} icon={Stethoscope} />
      </section>
      <div className="card p-5"><h2 className="text-xl font-semibold">Super Admin access</h2><p className="mt-2 text-sm leading-6 text-slate-600">This profile is available for platform monitoring only. Consultation notes, medical decisions, approved summaries and prescriptions remain read-only.</p></div>
    </div>
  );
}

export function generateStaticParams() {
  return globalDoctors.map((doctor) => ({ doctorId: doctor.id }));
}
