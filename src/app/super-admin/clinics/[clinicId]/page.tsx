import { notFound } from "next/navigation";

import { ClinicDetailTabs } from "@/components/super-admin/clinic-detail-tabs";
import { ClinicProfileHeader } from "@/components/super-admin/clinic-profile-header";

import {
  clinicById,
  clinics,
} from "@/mocks/clinics";
import { platformActivity } from "@/mocks/platform-activity";
import {
  globalAppointments,
  globalConsultations,
  globalDoctors,
  globalPatients,
  globalReceptionists,
} from "@/mocks/platform-analytics";

type ClinicDetailPageProps = {
  params: Promise<{
    clinicId: string;
  }>;
};

export default async function ClinicDetailPage({
  params,
}: ClinicDetailPageProps) {
  const { clinicId } = await params;

  const clinic = clinicById(clinicId);

  if (!clinic) {
    notFound();
  }

  const doctors = globalDoctors.filter(
    (doctor) => doctor.clinicId === clinic.id
  );

  const receptionists =
    globalReceptionists.filter(
      (receptionist) =>
        receptionist.clinicId === clinic.id
    );

  const patients = globalPatients.filter(
    (patient) => patient.clinicId === clinic.id
  );

  const appointments =
    globalAppointments.filter(
      (appointment) =>
        appointment.clinicId === clinic.id
    );

  const consultations =
    globalConsultations.filter(
      (consultation) =>
        consultation.clinicId === clinic.id
    );

  const clinicActivity =
    platformActivity.filter((item) => {
      const activity =
        item as unknown as Record<
          string,
          unknown
        >;

      const activityClinicId = String(
        activity.clinicId ?? ""
      );

      const activityClinicName = String(
        activity.clinic ?? ""
      );

      return (
        activityClinicId === clinic.id ||
        activityClinicName === clinic.name
      );
    });

  return (
    <div className="space-y-5">
      <ClinicProfileHeader clinic={clinic} />

      <ClinicDetailTabs
        clinic={clinic}
        doctors={doctors}
        receptionists={receptionists}
        patients={patients}
        appointments={appointments}
        consultations={consultations}
        activity={
          clinicActivity.length > 0
            ? clinicActivity
            : platformActivity.slice(0, 8)
        }
      />
    </div>
  );
}

export function generateStaticParams() {
  return clinics.map((clinic) => ({
    clinicId: clinic.id,
  }));
}