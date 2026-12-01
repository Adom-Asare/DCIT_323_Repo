/**
 * Frame for the admin pages: a side menu (top row on phones) plus the page.
 * Admin is desktop-first; it still has to work on a phone.
 */
import { NavLink, Outlet } from 'react-router';

const link = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 text-sm ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-200'}`;

export default function AdminLayout() {
  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <aside className="md:w-48" aria-label="Admin menu">
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          <NavLink to="/admin" end className={link}>Dashboard</NavLink>
          <NavLink to="/admin/posts" className={link}>Posts</NavLink>
          <NavLink to="/admin/reports" className={link}>Reports</NavLink>
          <NavLink to="/admin/users" className={link}>Users</NavLink>
          <NavLink to="/admin/settings" className={link}>Settings</NavLink>
        </nav>
      </aside>
      <section className="flex-1">
        <Outlet />
      </section>
    </div>
  );
}
