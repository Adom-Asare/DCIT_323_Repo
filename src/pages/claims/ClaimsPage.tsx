import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ClaimsPage() {
  return (
    <PagePlaceholder
      title="Claims"
      owner="Nigel"
      requirements={["FR-17 Accept or reject claims on your items", "Tabs: Received / Sent"]}
      notes="acceptClaim also opens a chat and sends a notification."
    />
  );
}
