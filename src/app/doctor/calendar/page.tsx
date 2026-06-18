import { AppointmentCalendar } from "@/components/calendar/appointment-calendar";

export default function DoctorCalendarPage() {
  return (
    <AppointmentCalendar
      role="doctor"
      doctorName="Dr. Sarah Mehta"
    />
  );
}