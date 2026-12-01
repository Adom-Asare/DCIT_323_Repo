import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function BrowsePage() {
  return (
    <PagePlaceholder
      title="Browse & Search"
      owner="Earl"
      requirements={["FR-12 Keyword search", "FR-13 Filters: category, location, date, status"]}
      notes="Keep filters in the URL with useSearchParams so results can be shared."
    />
  );
}
