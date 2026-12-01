/** FR-32: custom 404. Owner: Earl. Restyle once the design is ready. */
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl font-bold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page got lost too.</h1>
      <p className="mt-2 text-gray-600">Let's get you back home.</p>
      <Link to="/" className="mt-6 inline-block rounded-md bg-gray-900 px-4 py-2 text-white">Go home</Link>
    </div>
  );
}
