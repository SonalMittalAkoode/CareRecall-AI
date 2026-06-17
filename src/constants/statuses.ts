export type Status =
  | "Scheduled"
  | "Confirmed"
  | "Arrived"
  | "Waiting"
  | "In Consultation"
  | "Completed"
  | "Cancelled"
  | "No-show"
  | "Draft"
  | "Review Required"
  | "Approved"
  | "Sent"
  | "Delivered"
  | "Read"
  | "Failed"
  | "Connected"
  | "Disconnected";

export const statusStyles: Record<Status, string> = {
  Scheduled: "bg-blue-50 text-blue-700 border-blue-100",
  Confirmed: "bg-green-50 text-green-700 border-green-100",
  Arrived: "bg-cyan-50 text-cyan-700 border-cyan-100",
  Waiting: "bg-amber-50 text-amber-700 border-amber-100",
  "In Consultation": "bg-violet-50 text-violet-700 border-violet-100",
  Completed: "bg-green-50 text-green-700 border-green-100",
  Cancelled: "bg-red-50 text-red-700 border-red-100",
  "No-show": "bg-slate-100 text-slate-600 border-slate-200",
  Draft: "bg-slate-100 text-slate-600 border-slate-200",
  "Review Required": "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-green-50 text-green-700 border-green-100",
  Sent: "bg-blue-50 text-blue-700 border-blue-100",
  Delivered: "bg-green-50 text-green-700 border-green-100",
  Read: "bg-emerald-50 text-emerald-800 border-emerald-100",
  Failed: "bg-red-50 text-red-700 border-red-100",
  Connected: "bg-green-50 text-green-700 border-green-100",
  Disconnected: "bg-red-50 text-red-700 border-red-100",
};
