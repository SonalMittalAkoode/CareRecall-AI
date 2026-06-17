import { ListingPage } from "@/components/common/listing-page";

export default function Page() {
  return <ListingPage title="Notifications" description="Front desk alerts and follow-up prompts." dataset="appointments" medical={false} />;
}
