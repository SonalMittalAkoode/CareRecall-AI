import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalDoctors } from "@/mocks/platform-analytics";

export default function DoctorsPage() {
  return <GlobalRecordsPage title="All Doctors" description="View doctors across every registered clinic." rows={globalDoctors} filters={["Clinic", "Specialization", "City", "Availability", "Status"]} actions={["View", "View Clinic", "Activate / Deactivate"]} columns={[
    { key: "name", label: "Doctor" },
    { key: "id", label: "Doctor ID" },
    { key: "clinic", label: "Clinic" },
    { key: "specialization", label: "Specialization" },
    { key: "experience", label: "Experience" },
    { key: "patients", label: "Patients" },
    { key: "appointments", label: "Appointments" },
    { key: "availability", label: "Availability" },
    { key: "status", label: "Status" },
  ]} />;
}
