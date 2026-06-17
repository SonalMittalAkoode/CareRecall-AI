import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Waiting Queue" description="Track arrived patients and move them through the queue." dataset="appointments" medical={false} />;
}
