import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function AdminUsersPage() {
  return (
    <PagePlaceholder
      title="Admin · Users"
      owner="Joseph"
      requirements={["FR-25 Suspend / reactivate users"]}
      notes="Use setUserStatus."
    />
  );
}
