import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function NotificationsPage() {
  return (
    <PagePlaceholder
      title="Notifications"
      owner="Nigel"
      requirements={["FR-22 Claim received / accepted / rejected, new messages"]}
      notes="Mark as read on click and link to the related claim or chat."
    />
  );
}
