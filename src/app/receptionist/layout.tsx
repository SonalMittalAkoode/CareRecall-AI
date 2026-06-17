import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout role="receptionist">{children}</DashboardLayout>;
}
