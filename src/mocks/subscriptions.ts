import { Subscription } from "@/types/subscription";

export const subscriptions: Subscription[] = [
  { id: "sub-001", clinicId: "clinic-001", plan: "Enterprise", billingCycle: "Annual", startDate: "04 Jan 2026", renewalDate: "04 Jan 2027", amount: 288000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-002", clinicId: "clinic-002", plan: "Professional", billingCycle: "Monthly", startDate: "11 Jan 2026", renewalDate: "11 Jul 2026", amount: 24000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-003", clinicId: "clinic-003", plan: "Professional", billingCycle: "Monthly", startDate: "25 Jan 2026", renewalDate: "25 Jun 2026", amount: 24000, paymentStatus: "Due", status: "Active" },
  { id: "sub-004", clinicId: "clinic-004", plan: "Enterprise", billingCycle: "Annual", startDate: "02 Feb 2026", renewalDate: "02 Feb 2027", amount: 288000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-005", clinicId: "clinic-005", plan: "Enterprise", billingCycle: "Monthly", startDate: "18 Feb 2026", renewalDate: "18 Jul 2026", amount: 32000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-006", clinicId: "clinic-006", plan: "Basic", billingCycle: "Monthly", startDate: "09 Mar 2026", renewalDate: "09 Jul 2026", amount: 12000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-007", clinicId: "clinic-007", plan: "Professional", billingCycle: "Monthly", startDate: "21 Mar 2026", renewalDate: "21 Jun 2026", amount: 24000, paymentStatus: "Failed", status: "Paused" },
  { id: "sub-008", clinicId: "clinic-008", plan: "Trial", billingCycle: "Trial", startDate: "05 Apr 2026", renewalDate: "05 Jul 2026", amount: 0, paymentStatus: "Trial", status: "Trial" },
  { id: "sub-009", clinicId: "clinic-001", plan: "Enterprise", billingCycle: "Monthly", startDate: "04 Jun 2026", renewalDate: "04 Jul 2026", amount: 32000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-010", clinicId: "clinic-002", plan: "Professional", billingCycle: "Annual", startDate: "11 Jun 2026", renewalDate: "11 Jun 2027", amount: 216000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-011", clinicId: "clinic-003", plan: "Basic", billingCycle: "Monthly", startDate: "15 Jun 2026", renewalDate: "15 Jul 2026", amount: 12000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-012", clinicId: "clinic-004", plan: "Enterprise", billingCycle: "Monthly", startDate: "16 Jun 2026", renewalDate: "16 Jul 2026", amount: 32000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-013", clinicId: "clinic-005", plan: "Professional", billingCycle: "Monthly", startDate: "16 Jun 2026", renewalDate: "16 Jul 2026", amount: 24000, paymentStatus: "Paid", status: "Active" },
  { id: "sub-014", clinicId: "clinic-006", plan: "Trial", billingCycle: "Trial", startDate: "17 Jun 2026", renewalDate: "17 Jul 2026", amount: 0, paymentStatus: "Trial", status: "Trial" },
  { id: "sub-015", clinicId: "clinic-008", plan: "Basic", billingCycle: "Monthly", startDate: "17 Jun 2026", renewalDate: "17 Jul 2026", amount: 12000, paymentStatus: "Due", status: "Active" },
];
