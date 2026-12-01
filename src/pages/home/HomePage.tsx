import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function HomePage() {
  return (
    <PagePlaceholder
      title="Home"
      owner="Earl"
      requirements={["FR-11 Recent items feed with Lost and Found tabs (guests can browse)"]}
      notes="Use getItems({ type }) from services. Build a reusable ItemCard in components/items."
    />
  );
}
