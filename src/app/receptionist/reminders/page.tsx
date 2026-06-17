import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Reminders" description="Static reminders sent, delivered and read by patients." dataset="appointments" medical={false} />;
}
