import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function AdminDashboardPage() {
  return (
    <PagePlaceholder
      title="Admin Dashboard"
      owner="Joseph"
      requirements={["FR-28 Items posted, items returned, return rate, open reports"]}
      notes="Use getStats."
    />
  );
}
