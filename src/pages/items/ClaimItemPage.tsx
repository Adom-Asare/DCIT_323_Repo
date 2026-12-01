import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ClaimItemPage() {
  return (
    <PagePlaceholder
      title="Claim Item"
      owner="Nigel"
      requirements={["FR-15 Send a claim", "FR-16 Answer the finder's verification question"]}
      notes="Use createClaim from services."
    />
  );
}
