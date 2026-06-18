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
    { label: "Appointments", href: "/admin/appointments", icon: CalendarDays},
    { label: "Patients", href: "/admin/patients", icon: Users },
    { label: "Doctors", href: "/admin/doctors", icon: Stethoscope },
    { label: "Receptionists", href: "/admin/receptionists", icon: UserRoundCog },
    { label: "Consultations", href: "/admin/consultations", icon: ClipboardList },
    { label: "Summaries", href: "/admin/summaries", icon: FileText},
    { label: "WhatsApp", href: "/admin/whatsapp", icon: MessageCircle },
  ],
  receptionist: [
    { label: "Dashboard", href: "/receptionist/dashboard", icon: LayoutDashboard },
    { label: "Appointments", href: "/receptionist/appointments", icon: CalendarDays },
    { label: "Calendar", href: "/receptionist/calendar", icon: Clock },
    { label: "Patients", href: "/receptionist/patients", icon: Users },
    { label: "WhatsApp Requests", href: "/receptionist/whatsapp-requests", icon: MessageCircle},
    { label: "Doctor Availability", href: "/receptionist/doctor-availability", icon: Stethoscope },
    { label: "Waiting Queue", href: "/receptionist/waiting-queue", icon: ClipboardList },
  ],
  doctor: [
    { label: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
    { label: "Patients", href: "/doctor/patients", icon: Users },
    { label: "Consultations", href: "/doctor/consultations/consultation-001", icon: Stethoscope },
    { label: "Calendar", href: "/doctor/calendar", icon: Clock },
    { label: "Notifications", href: "/doctor/notifications", icon: Bell },
  ],
};
