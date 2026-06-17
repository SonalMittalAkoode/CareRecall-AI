export const patients = [
  { id: "patient-001", name: "Ananya Sharma", age: 34, gender: "Female", phone: "+91 98765 43210", city: "Mumbai", condition: "Type 2 Diabetes", allergies: "Penicillin", lastVisit: "16 Jun 2026" },
  { id: "patient-002", name: "Rohan Iyer", age: 42, gender: "Male", phone: "+91 98220 77881", city: "Pune", condition: "Hypertension", allergies: "None", lastVisit: "15 Jun 2026" },
  { id: "patient-003", name: "Meera Nair", age: 28, gender: "Female", phone: "+91 90044 22331", city: "Navi Mumbai", condition: "Migraine", allergies: "Ibuprofen", lastVisit: "14 Jun 2026" },
  { id: "patient-004", name: "Kabir Khan", age: 51, gender: "Male", phone: "+91 99876 12005", city: "Thane", condition: "Asthma", allergies: "Dust", lastVisit: "12 Jun 2026" },
];

export const doctors = [
  { id: "doctor-001", name: "Dr. Sarah Mehta", specialty: "Internal Medicine", status: "Available", room: "Room 204", appointments: 8 },
  { id: "doctor-002", name: "Dr. Arjun Rao", specialty: "Cardiology", status: "In Consultation", room: "Room 110", appointments: 6 },
  { id: "doctor-003", name: "Dr. Nisha Kapoor", specialty: "Dermatology", status: "Available", room: "Room 302", appointments: 5 },
  { id: "doctor-004", name: "Dr. Vikram Menon", specialty: "Pulmonology", status: "Away", room: "Room 218", appointments: 3 },
];

export const receptionists = [
  { name: "Priya Desai", shift: "Morning", desk: "Front Desk A", handled: 32 },
  { name: "Karan Malhotra", shift: "Evening", desk: "Front Desk B", handled: 24 },
  { name: "Sneha Patil", shift: "Morning", desk: "WhatsApp Desk", handled: 41 },
];

export const appointments = [
  { time: "09:00", patient: "Ananya Sharma", doctor: "Dr. Sarah Mehta", type: "Follow-up", source: "WhatsApp", status: "Confirmed" },
  { time: "09:30", patient: "Rohan Iyer", doctor: "Dr. Arjun Rao", type: "New Visit", source: "Phone", status: "Waiting" },
  { time: "10:15", patient: "Meera Nair", doctor: "Dr. Nisha Kapoor", type: "Review", source: "Walk-in", status: "Arrived" },
  { time: "11:00", patient: "Kabir Khan", doctor: "Dr. Vikram Menon", type: "Consultation", source: "Reception", status: "Scheduled" },
  { time: "12:30", patient: "Ananya Sharma", doctor: "Dr. Sarah Mehta", type: "Diet Review", source: "WhatsApp", status: "Completed" },
];

export const consultations = [
  { patient: "Ananya Sharma", doctor: "Dr. Sarah Mehta", date: "16 Jun 2026", summaryStatus: "Review Required", prescriptionStatus: "Draft" },
  { patient: "Rohan Iyer", doctor: "Dr. Arjun Rao", date: "16 Jun 2026", summaryStatus: "Approved", prescriptionStatus: "Sent" },
  { patient: "Meera Nair", doctor: "Dr. Nisha Kapoor", date: "15 Jun 2026", summaryStatus: "Approved", prescriptionStatus: "Delivered" },
  { patient: "Kabir Khan", doctor: "Dr. Vikram Menon", date: "14 Jun 2026", summaryStatus: "Review Required", prescriptionStatus: "Draft" },
];

export const activityLogs = [
  "Priya confirmed Ananya Sharma's appointment",
  "Dr. Sarah approved a consultation summary",
  "Prescription shared with Rohan Iyer",
  "WhatsApp reminder delivered to Meera Nair",
  "Local backup completed at 08:30 AM",
];

export const chartData = [
  { day: "Mon", appointments: 32, completed: 26 },
  { day: "Tue", appointments: 38, completed: 31 },
  { day: "Wed", appointments: 34, completed: 29 },
  { day: "Thu", appointments: 42, completed: 36 },
  { day: "Fri", appointments: 48, completed: 41 },
  { day: "Sat", appointments: 30, completed: 25 },
];

export const messages = [
  {
    id: "conv-001",
    patient: "Ananya Sharma",
    status: "Read",
    request: "Follow-up appointment with Dr. Sarah",
    phone: "+91 98765 43210",
    thread: [
      { from: "patient", text: "Can I get an appointment today for my sugar review?", status: "Read" },
      { from: "clinic", text: "Dr. Sarah is available at 9:00 AM. Shall we confirm?", status: "Delivered" },
      { from: "patient", text: "Yes, please confirm.", status: "Read" },
    ],
  },
  {
    id: "conv-002",
    patient: "Rohan Iyer",
    status: "Delivered",
    request: "Cardiology review request",
    phone: "+91 98220 77881",
    thread: [
      { from: "patient", text: "I need to reschedule my appointment.", status: "Read" },
      { from: "clinic", text: "We can move it to 11:30 AM tomorrow.", status: "Delivered" },
    ],
  },
];

export const transcript = [
  "Patient reports improved fasting sugar readings over the last week.",
  "Doctor advised continuing Metformin 500 mg twice daily after meals.",
  "Patient mentioned mild dizziness in the morning; hydration and meal timing discussed.",
  "Follow-up requested in two weeks with fasting and post-meal glucose log.",
];
