import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ProfilePage() {
  return (
    <PagePlaceholder
      title="My Profile"
      owner="Nigel"
      requirements={["FR-04 My posts and my claims"]}
      notes="Use getItemsByPoster and getClaimsSent."
    />
  );
}
