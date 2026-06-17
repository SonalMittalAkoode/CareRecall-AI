import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Calendar" description="Daily appointment calendar with room and doctor availability context." dataset="appointments" medical={false} />;
}
