import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function PostItemPage() {
  return (
    <PagePlaceholder
      title="Post an Item"
      owner="Daniel"
      requirements={["FR-05 Lost or Found post: title, category, description, location, date, 1-3 photos", "FR-08 'Handed in to' field (found items)", "FR-09 Blur prompt for sensitive categories", "FR-16 Verification question (found items)", "NFR-08 Validation with clear error messages"]}
      notes="Photos: preview with URL.createObjectURL for now, check type and size (NFR-06)."
    />
  );
}
