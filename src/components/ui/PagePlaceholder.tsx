/**
 * Temporary stand-in for a page that hasn't been built yet.
 * Shows who owns the page and which requirements it covers.
 * Delete it from your page once you start building.
 */
interface Props {
  title: string;
  owner: string;
  requirements: string[];
  notes?: string;
}

export default function PagePlaceholder({ title, owner, requirements, notes }: Props) {
  return (
    <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-gray-600">
        Owner: <strong>{owner}</strong> · Not built yet
      </p>
      <h2 className="mt-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Requirements</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {requirements.map((r) => <li key={r}>{r}</li>)}
      </ul>
      {notes && <p className="mt-4 text-sm text-gray-700">{notes}</p>}
    </div>
  );
}
