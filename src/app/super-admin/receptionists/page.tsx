import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalReceptionists } from "@/mocks/platform-analytics";

export default function ReceptionistsPage() {
  return <GlobalRecordsPage title="All Receptionists" description="Track front desk staff activity across the platform." rows={globalReceptionists} filters={["Clinic", "Status"]} actions={["View", "View Clinic", "Activate / Deactivate"]} columns={[
    { key: "name", label: "Receptionist" },
    { key: "id", label: "Staff ID" },
    { key: "clinic", label: "Clinic" },
    { key: "contact", label: "Contact" },
    { key: "appointmentsManaged", label: "Appointments Managed" },
    { key: "lastActive", label: "Last Active" },
    { key: "status", label: "Status" },
  ]} />;
}
