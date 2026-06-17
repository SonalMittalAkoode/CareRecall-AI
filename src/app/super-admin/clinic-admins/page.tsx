import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { clinicAdmins, clinics } from "@/mocks/clinics";

export default function ClinicAdminsPage() {
  const rows = clinicAdmins.map((admin) => ({ ...admin, clinic: clinics.find((clinic) => clinic.id === admin.clinicId)?.name ?? "Clinic" }));
  return <GlobalRecordsPage title="Clinic Admins" description="Monitor all clinic administrators and platform access status." rows={rows} filters={["Clinic", "Status"]} actions={["View", "View Clinic", "Activate / Deactivate"]} columns={[
    { key: "name", label: "Clinic Admin" },
    { key: "id", label: "Admin ID" },
    { key: "clinic", label: "Clinic" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "lastActive", label: "Last Active" },
    { key: "status", label: "Status" },
  ]} />;
}
