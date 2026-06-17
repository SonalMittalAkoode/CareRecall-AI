export type ClinicStatus = "Active" | "Suspended" | "Pending";
export type SubscriptionPlan = "Basic" | "Professional" | "Enterprise" | "Trial";
export type WhatsappStatus = "Connected" | "Disconnected" | "Pending";
export type StorageStatus = "Healthy" | "Warning" | "Critical";

export type Clinic = {
  id: string;
  name: string;
  logo: string;
  type: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  adminName: string;
  doctorCount: number;
  receptionistCount: number;
  patientCount: number;
  appointmentCount: number;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStatus: "Active" | "Trial" | "Past Due" | "Paused";
  storageUsed: number;
  storageLimit: number;
  whatsappStatus: WhatsappStatus;
  status: ClinicStatus;
  createdAt: string;
};

export type ClinicAdmin = {
  id: string;
  name: string;
  clinicId: string;
  email: string;
  phone: string;
  lastActive: string;
  status: "Active" | "Inactive";
};
