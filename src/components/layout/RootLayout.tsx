/**
 * The frame around every user-facing page: navbar on top, page in the middle,
 * footer at the bottom, and a bottom nav on phones.
 * Plain styling for now; restyled once the Claude Design style guide is ready.
 */
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileNav from './MobileNav';

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 md:pb-10">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
