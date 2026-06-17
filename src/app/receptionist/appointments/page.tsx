import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Appointments" description="Confirm, reschedule, cancel and update today's front desk appointments." dataset="appointments" medical={false} />;
}
