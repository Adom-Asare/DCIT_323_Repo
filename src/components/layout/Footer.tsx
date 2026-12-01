import { Link } from 'react-router';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="hidden border-t border-gray-200 bg-white md:block">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-gray-600">
        <p>© {YEAR} Homing · DCIT 323 · Group 19 (Motive)</p>
        <div className="flex gap-4">
          <Link to="/how-it-works" className="hover:underline">How it works</Link>
          <Link to="/safety" className="hover:underline">Safety tips</Link>
          <Link to="/terms" className="hover:underline">Terms</Link>
          <Link to="/privacy" className="hover:underline">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
