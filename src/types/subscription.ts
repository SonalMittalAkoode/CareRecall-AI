import { SubscriptionPlan } from "./clinic";

export type Subscription = {
  id: string;
  clinicId: string;
  plan: SubscriptionPlan;
  billingCycle: "Monthly" | "Annual" | "Trial";
  startDate: string;
  renewalDate: string;
  amount: number;
  paymentStatus: "Paid" | "Due" | "Failed" | "Trial";
  status: "Active" | "Trial" | "Paused" | "Cancelled";
};
