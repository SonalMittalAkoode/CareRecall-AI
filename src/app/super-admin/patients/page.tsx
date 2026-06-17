import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalPatients } from "@/mocks/platform-analytics";

export default function PatientsPage() {
  return <GlobalRecordsPage title="All Patients" description="Read-only platform patient index with clinic context and minimal medical exposure." rows={globalPatients} filters={["Clinic", "Doctor", "City", "Last Visit", "Status"]} actions={["View Patient", "View Clinic"]} readOnly columns={[
    { key: "name", label: "Patient" },
    { key: "id", label: "Patient ID" },
    { key: "clinic", label: "Clinic" },
    { key: "assignedDoctor", label: "Assigned Doctor" },
    { key: "age", label: "Age" },
    { key: "gender", label: "Gender" },
    { key: "lastVisit", label: "Last Visit" },
    { key: "appointments", label: "Appointments" },
    { key: "status", label: "Status" },
  ]} />;
}
