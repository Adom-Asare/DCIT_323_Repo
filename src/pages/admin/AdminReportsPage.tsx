import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function AdminReportsPage() {
  return (
    <PagePlaceholder
      title="Admin · Reports"
      owner="Joseph"
      requirements={["FR-25 Dismiss, remove content or suspend user"]}
      notes="Use getReports and resolveReport."
    />
  );
}
