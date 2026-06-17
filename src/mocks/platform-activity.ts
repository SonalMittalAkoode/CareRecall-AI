import { PlatformActivity } from "@/types/platform";
import { clinics } from "./clinics";

const activities = [
  ["New clinic registered", "Clinics", "Info", "Success"],
  ["Doctor added to clinic", "Doctors", "Info", "Success"],
  ["Subscription upgraded", "Subscriptions", "Info", "Success"],
  ["Storage limit warning", "Storage", "Warning", "Pending"],
  ["WhatsApp integration disconnected", "WhatsApp", "Critical", "Failed"],
  ["Clinic account suspended", "Administration", "Warning", "Success"],
  ["Patient registered", "Patients", "Info", "Success"],
  ["Appointment cancelled", "Appointments", "Warning", "Success"],
  ["Summary approved", "Summaries", "Info", "Success"],
  ["Prescription shared", "Prescriptions", "Info", "Success"],
];

export const platformActivity: PlatformActivity[] = Array.from({ length: 25 }, (_, index) => {
  const clinic = clinics[index % clinics.length];
  const [activity, module, severity, status] = activities[index % activities.length];
  return {
    id: `log-${String(index + 1).padStart(3, "0")}`,
    timestamp: `17 Jun 2026, ${String(8 + (index % 10)).padStart(2, "0")}:${index % 2 === 0 ? "15" : "45"}`,
    user: ["Aarav Sharma", clinic.adminName, "Dr. Sarah Mehta", "Priya Desai"][index % 4],
    role: ["Super Admin", "Clinic Admin", "Doctor", "Receptionist"][index % 4],
    clinic: clinic.name,
    activity,
    module,
    severity: severity as PlatformActivity["severity"],
    status: status as PlatformActivity["status"],
    details: `${activity} recorded for ${clinic.name}. This is static platform audit data for frontend monitoring.`,
  };
});
