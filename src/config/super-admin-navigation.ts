import { Building2, CalendarDays, CreditCard, FileText, HardDrive, LayoutDashboard, MessageCircle, MessagesSquare, Pill, ScrollText, Settings, ShieldCheck, Stethoscope, UserRound, Users } from "lucide-react";

export const superAdminNavigation = [
  { label: "Dashboard", href: "/super-admin/dashboard", icon: LayoutDashboard },
  { type: "section", label: "Platform Management" },
  { label: "Clinics", href: "/super-admin/clinics", icon: Building2 },
  // { label: "Clinic Admins", href: "/super-admin/clinic-admins", icon: ShieldCheck },
  // { label: "Doctors", href: "/super-admin/doctors", icon: Stethoscope },
  // { label: "Patients", href: "/super-admin/patients", icon: Users },
  { type: "section", label: "Clinical Operations" },
  // { label: "Appointments", href: "/super-admin/appointments", icon: CalendarDays },
  { label: "Patient Records",href: "/super-admin/patient-records", icon: FileText },
  // { label: "Consultations", href: "/super-admin/consultations", icon: MessagesSquare },
  // { label: "Summaries", href: "/super-admin/summaries", icon: FileText },
  // { label: "Prescriptions", href: "/super-admin/prescriptions", icon: Pill },
  // { type: "section", label: "Communication" },
  // { label: "WhatsApp Activity", href: "/super-admin/whatsapp", icon: MessageCircle },
  { type: "section", label: "Business" },
  { label: "Subscriptions", href: "/super-admin/subscriptions", icon: CreditCard },
  { label: "Storage Usage", href: "/super-admin/storage", icon: HardDrive },
  { type: "section", label: "Administration" },
  // { label: "Activity Logs", href: "/super-admin/activity-logs", icon: ScrollText },
  { label: "Platform Settings", href: "/super-admin/platform-settings", icon: Settings },
];
