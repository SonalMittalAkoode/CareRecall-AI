import { clinics } from "./clinics";

const doctorNames = ["Dr. Sarah Mehta", "Dr. Arjun Rao", "Dr. Nisha Kapoor", "Dr. Vikram Menon", "Dr. Kavya Sharma", "Dr. Raghav Gupta", "Dr. Aditi Nair", "Dr. Mohit Batra", "Dr. Leena Dsouza", "Dr. Ritesh Jain"];
const patientNames = ["Ananya Sharma", "Rohan Iyer", "Meera Nair", "Kabir Khan", "Saanvi Kapoor", "Vihaan Malhotra", "Diya Menon", "Arnav Singh", "Ira Bose", "Neil Verma"];

export const platformGrowth = [
  { month: "Jan", clinics: 12, doctors: 78, patients: 5240 },
  { month: "Feb", clinics: 18, doctors: 112, patients: 8240 },
  { month: "Mar", clinics: 24, doctors: 158, patients: 11280 },
  { month: "Apr", clinics: 31, doctors: 204, patients: 16120 },
  { month: "May", clinics: 39, doctors: 264, patients: 21840 },
  { month: "Jun", clinics: 48, doctors: 316, patients: 28450 },
  { month: "Jul", clinics: 54, doctors: 352, patients: 32780 },
  { month: "Aug", clinics: 59, doctors: 389, patients: 37120 },
  { month: "Sep", clinics: 66, doctors: 436, patients: 42900 },
  { month: "Oct", clinics: 72, doctors: 482, patients: 48600 },
  { month: "Nov", clinics: 81, doctors: 540, patients: 55340 },
  { month: "Dec", clinics: 90, doctors: 612, patients: 64200 },
];

export const platformStats = [
  { label: "Total Clinics", value: "48", trend: "+12% vs last month", helper: "8 onboarded this quarter" },
  { label: "Active Clinics", value: "42", trend: "87.5% active", helper: "3 pending approvals" },
  { label: "Total Doctors", value: "316", trend: "+34 this month", helper: "Across all clinics" },
  { label: "Total Patients", value: "28,450", trend: "+2,410 this month", helper: "Registered records" },
  { label: "Today's Appointments", value: "684", trend: "92% confirmed", helper: "All clinic schedules" },
  { label: "Monthly Consultations", value: "12,840", trend: "+18% month over month", helper: "Completed and in review" },
  { label: "Active Subscriptions", value: "42", trend: "6 enterprise upgrades", helper: "Paid clinics" },
  { label: "Trial Clinics", value: "4", trend: "2 expire in 10 days", helper: "Conversion watchlist" },
  { label: "Storage Used", value: "4.37 TB", trend: "68% of allocation", helper: "Transcripts and documents" },
  { label: "WhatsApp Messages", value: "86,420", trend: "98.2% delivered", helper: "This month" },
  { label: "Pending Clinic Approvals", value: "3", trend: "1 high priority", helper: "New registrations" },
  { label: "Platform Alerts", value: "5", trend: "2 storage warnings", helper: "Needs operations review" },
];

export const systemHealth = [
  { label: "Frontend Status", status: "Operational", detail: "All dashboard shells responding" },
  { label: "WhatsApp Services", status: "Operational", detail: "98.2% delivery success" },
  { label: "Transcription Service", status: "Operational", detail: "Median queue 1.8 minutes" },
  { label: "Storage Systems", status: "Warning", detail: "2 clinics above warning threshold" },
  { label: "Notification Service", status: "Operational", detail: "Reminders delivered normally" },
];

export const globalDoctors = Array.from({ length: 20 }, (_, index) => {
  const clinic = clinics[index % clinics.length];
  return {
    id: `doctor-${String(index + 1).padStart(3, "0")}`,
    name: doctorNames[index % doctorNames.length],
    clinicId: clinic.id,
    clinic: clinic.name,
    specialization: ["Internal Medicine", "Cardiology", "Dermatology", "Pulmonology", "Pediatrics"][index % 5],
    experience: `${5 + (index % 16)} years`,
    patients: 180 + index * 17,
    appointments: 8 + (index % 9),
    availability: index % 4 === 0 ? "Away" : index % 3 === 0 ? "In Consultation" : "Available",
    status: index % 7 === 0 ? "Inactive" : "Active",
    city: clinic.city,
  };
});

export const globalReceptionists = Array.from({ length: 15 }, (_, index) => {
  const clinic = clinics[index % clinics.length];
  return {
    id: `staff-${String(index + 1).padStart(3, "0")}`,
    name: ["Priya Desai", "Karan Malhotra", "Sneha Patil", "Aman Bedi", "Riya Joshi"][index % 5],
    clinicId: clinic.id,
    clinic: clinic.name,
    contact: `+91 98${index + 10}00 ${String(12000 + index).slice(0, 5)}`,
    appointmentsManaged: 42 + index * 6,
    lastActive: index % 4 === 0 ? "Yesterday" : "Today",
    status: index % 6 === 0 ? "Inactive" : "Active",
  };
});

export const globalPatients = Array.from({ length: 30 }, (_, index) => {
  const clinic = clinics[index % clinics.length];
  const doctor = globalDoctors[index % globalDoctors.length];
  return {
    id: `patient-${String(index + 1).padStart(3, "0")}`,
    name: patientNames[index % patientNames.length],
    clinicId: clinic.id,
    clinic: clinic.name,
    assignedDoctor: doctor.name,
    age: 24 + (index % 48),
    gender: index % 2 === 0 ? "Female" : "Male",
    city: clinic.city,
    lastVisit: `${String(1 + (index % 17)).padStart(2, "0")} Jun 2026`,
    appointments: 1 + (index % 8),
    status: index % 9 === 0 ? "Inactive" : "Active",
  };
});

export const globalAppointments = Array.from({ length: 40 }, (_, index) => {
  const clinic = clinics[index % clinics.length];
  const doctor = globalDoctors[index % globalDoctors.length];
  const patient = globalPatients[index % globalPatients.length];
  return {
    id: `apt-${String(index + 1).padStart(4, "0")}`,
    patient: patient.name,
    clinicId: clinic.id,
    clinic: clinic.name,
    doctor: doctor.name,
    date: `${String(17 + (index % 9)).padStart(2, "0")} Jun 2026`,
    time: `${String(9 + (index % 9)).padStart(2, "0")}:${index % 2 === 0 ? "00" : "30"}`,
    source: ["WhatsApp", "Phone", "Walk-in", "Reception"][index % 4],
    status: ["Confirmed", "Completed", "Cancelled", "No-show", "Waiting"][index % 5],
  };
});

export const globalConsultations = Array.from({ length: 20 }, (_, index) => {
  const appointment = globalAppointments[index];
  return {
    id: `cons-${String(index + 1).padStart(4, "0")}`,
    patient: appointment.patient,
    clinicId: appointment.clinicId,
    clinic: appointment.clinic,
    doctor: appointment.doctor,
    date: appointment.date,
    duration: `${18 + (index % 22)} min`,
    summaryStatus: index % 3 === 0 ? "Review Required" : "Approved",
    prescriptionStatus: index % 4 === 0 ? "Draft" : "Sent",
    status: index % 5 === 0 ? "In Review" : "Completed",
  };
});

export const globalSummaries = globalConsultations.slice(0, 15).map((consultation, index) => ({
  id: `sum-${String(index + 1).padStart(4, "0")}`,
  patient: consultation.patient,
  clinicId: consultation.clinicId,
  clinic: consultation.clinic,
  doctor: consultation.doctor,
  consultationDate: consultation.date,
  status: consultation.summaryStatus,
  approvedDate: index % 3 === 0 ? "Pending" : "17 Jun 2026",
}));

export const globalPrescriptions = globalConsultations.slice(0, 15).map((consultation, index) => ({
  id: `rx-${String(index + 1).padStart(4, "0")}`,
  patient: consultation.patient,
  clinicId: consultation.clinicId,
  clinic: consultation.clinic,
  doctor: consultation.doctor,
  date: consultation.date,
  medicines: `${2 + (index % 4)} medicines`,
  approvalStatus: index % 4 === 0 ? "Draft" : "Approved",
  sharingStatus: index % 3 === 0 ? "Not Shared" : "Shared",
}));

export const whatsappStats = [
  ["Total Messages", "86,420"],
  ["Delivered", "84,880"],
  ["Read", "71,240"],
  ["Failed", "420"],
  ["Appointment Requests", "12,860"],
  ["Reminders Sent", "38,420"],
  ["Summaries Shared", "8,940"],
  ["Prescriptions Shared", "9,120"],
];

export const whatsappClinicActivity = clinics.map((clinic, index) => ({
  clinicId: clinic.id,
  clinic: clinic.name,
  connectedNumber: clinic.phone,
  messagesSent: 6800 + index * 840,
  delivered: 6620 + index * 812,
  read: 5240 + index * 620,
  failed: 14 + index * 8,
  connectionStatus: clinic.whatsappStatus,
}));
