import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function EditItemPage() {
  return (
    <PagePlaceholder
      title="Edit Item"
      owner="Daniel"
      requirements={["FR-06 Edit or delete your own post", "FR-07 Mark as Resolved", "FR-10 Renew an archived post"]}
      notes="Only the poster may edit. Redirect everyone else."
    />
  );
}
