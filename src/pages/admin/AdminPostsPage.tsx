import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function AdminPostsPage() {
  return (
    <PagePlaceholder
      title="Admin · Posts"
      owner="Joseph"
      requirements={["FR-24 View all posts and remove spam", "FR-26 Mark an item as Returned"]}
      notes="Use getAllItemsForAdmin. Removing sets status to 'removed'."
    />
  );
}
