import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalSummaries } from "@/mocks/platform-analytics";

export default function SummariesPage() {
  return <GlobalRecordsPage title="Global Summaries" description="Read-only view of AI consultation summaries across clinics." rows={globalSummaries} filters={["Clinic", "Doctor", "Status", "Date"]} actions={["View Summary", "View Clinic"]} readOnly columns={[
    { key: "id", label: "Summary ID" },
    { key: "patient", label: "Patient" },
    { key: "clinic", label: "Clinic" },
    { key: "doctor", label: "Doctor" },
    { key: "consultationDate", label: "Consultation Date" },
    { key: "status", label: "Status" },
    { key: "approvedDate", label: "Approved Date" },
  ]} />;
}
