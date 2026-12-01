import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ItemDetailPage() {
  return (
    <PagePlaceholder
      title="Item Detail"
      owner="Daniel"
      requirements={["FR-14 Photos, details and status", "FR-15 Claim button (logged-in users)", "FR-23 Report this post"]}
      notes="Read the id with useParams. Show a lock icon if the item has a verificationQuestion."
    />
  );
}
