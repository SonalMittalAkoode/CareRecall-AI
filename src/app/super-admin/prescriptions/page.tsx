import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalPrescriptions } from "@/mocks/platform-analytics";

export default function PrescriptionsPage() {
  return <GlobalRecordsPage title="Global Prescriptions" description="Read-only prescription monitoring without edit, approval, lock or delete controls." rows={globalPrescriptions} filters={["Clinic", "Doctor", "Approval Status", "Sharing Status"]} actions={["View Prescription", "View Clinic"]} readOnly columns={[
    { key: "id", label: "Prescription ID" },
    { key: "patient", label: "Patient" },
    { key: "clinic", label: "Clinic" },
    { key: "doctor", label: "Doctor" },
    { key: "date", label: "Date" },
    { key: "medicines", label: "Medicines" },
    { key: "approvalStatus", label: "Approval Status" },
    { key: "sharingStatus", label: "Sharing Status" },
  ]} />;
}
