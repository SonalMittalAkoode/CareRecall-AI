import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalConsultations } from "@/mocks/platform-analytics";

export default function ConsultationsPage() {
  return <GlobalRecordsPage title="Global Consultations" description="Read-only consultation monitoring across all clinics." rows={globalConsultations} filters={["Clinic", "Doctor", "Date", "Status"]} actions={["View Details", "View Clinic"]} readOnly columns={[
    { key: "id", label: "Consultation ID" },
    { key: "patient", label: "Patient" },
    { key: "clinic", label: "Clinic" },
    { key: "doctor", label: "Doctor" },
    { key: "date", label: "Date" },
    { key: "duration", label: "Duration" },
    { key: "summaryStatus", label: "Summary Status" },
    { key: "prescriptionStatus", label: "Prescription Status" },
    { key: "status", label: "Status" },
  ]} />;
}
