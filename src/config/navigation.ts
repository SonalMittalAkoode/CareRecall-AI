import { Activity, Bell, BookOpen, CalendarDays, ClipboardList, Database, FileText, LayoutDashboard, MessageCircle, Pill, Settings, Stethoscope, Users, UserRound, UserRoundCog, Clock, FolderOpen } from "lucide-react";
import { superAdminNavigation } from "./super-admin-navigation";

export const roleRoutes = {
  "super-admin": "/super-admin/dashboard",
  admin: "/admin/dashboard",
  receptionist: "/receptionist/dashboard",
  doctor: "/doctor/dashboard",
};

export const navigations = {
  "super-admin": superAdminNavigation,
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Appointments", href: "/admin/appointments", icon: CalendarDays, badge: "42" },
    { label: "Patients", href: "/admin/patients", icon: Users },
    { label: "Doctors", href: "/admin/doctors", icon: Stethoscope },
    { label: "Receptionists", href: "/admin/receptionists", icon: UserRoundCog },
    { label: "Consultations", href: "/admin/consultations", icon: ClipboardList },
    { label: "Summaries", href: "/admin/summaries", icon: FileText, badge: "6" },
    { label: "Prescriptions", href: "/admin/prescriptions", icon: Pill },
    { label: "WhatsApp", href: "/admin/whatsapp", icon: MessageCircle },
    { label: "Reports", href: "/admin/reports", icon: BookOpen },
    { label: "Local Storage", href: "/admin/local-storage", icon: Database },
    { label: "User Management", href: "/admin/user-management", icon: UserRound },
    { label: "Clinic Settings", href: "/admin/settings", icon: Settings },
    { label: "Activity Logs", href: "/admin/activity-logs", icon: Activity },
  ],
  receptionist: [
    { label: "Dashboard", href: "/receptionist/dashboard", icon: LayoutDashboard },
    { label: "Appointments", href: "/receptionist/appointments", icon: CalendarDays },
    { label: "Calendar", href: "/receptionist/calendar", icon: Clock },
    { label: "Patients", href: "/receptionist/patients", icon: Users },
    { label: "WhatsApp Requests", href: "/receptionist/whatsapp-requests", icon: MessageCircle, badge: "9" },
    { label: "Doctor Availability", href: "/receptionist/doctor-availability", icon: Stethoscope },
    { label: "Waiting Queue", href: "/receptionist/waiting-queue", icon: ClipboardList },
    { label: "Reminders", href: "/receptionist/reminders", icon: Bell },
    { label: "Notifications", href: "/receptionist/notifications", icon: Bell },
  ],
  doctor: [
    { label: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
    { label: "My Appointments", href: "/doctor/appointments", icon: CalendarDays },
    { label: "Waiting Patients", href: "/doctor/waiting-patients", icon: ClipboardList },
    { label: "Patients", href: "/doctor/patients", icon: Users },
    { label: "Consultations", href: "/doctor/consultations/consultation-001", icon: Stethoscope },
    { label: "Summaries", href: "/doctor/summaries", icon: FileText },
    { label: "Prescriptions", href: "/doctor/prescriptions", icon: Pill },
    { label: "Follow-ups", href: "/doctor/follow-ups", icon: Clock },
    { label: "Documents", href: "/doctor/documents", icon: FolderOpen },
    { label: "Notifications", href: "/doctor/notifications", icon: Bell },
    { label: "Profile and Availability", href: "/doctor/profile", icon: UserRound },
  ],
};
