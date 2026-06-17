import { GlobalRecordsPage } from "@/components/super-admin/global-records-page";
import { globalAppointments } from "@/mocks/platform-analytics";

export default function AppointmentsPage() {
  return <GlobalRecordsPage title="Global Appointments" description="Monitor appointments from every connected clinic." rows={globalAppointments} filters={["Clinic", "Doctor", "Date", "Status", "Appointment Source"]} actions={["View Appointment", "View Clinic"]} columns={[
    { key: "id", label: "Appointment ID" },
    { key: "patient", label: "Patient" },
    { key: "clinic", label: "Clinic" },
    { key: "doctor", label: "Doctor" },
    { key: "date", label: "Date" },
    { key: "time", label: "Time" },
    { key: "source", label: "Source" },
    { key: "status", label: "Status" },
  ]} />;
}
