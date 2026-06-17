import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Doctor Availability" description="View availability, rooms and appointment load before booking." dataset="doctors" medical={false} />;
}
