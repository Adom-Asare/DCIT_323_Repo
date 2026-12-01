/**
 * Top navigation. Desktop shows all links; phones get the bottom MobileNav instead.
 */
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-200'}`;

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <Link to="/" className="text-xl font-bold">Homing</Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/browse" className={linkClass}>Browse</NavLink>
          <NavLink to="/how-it-works" className={linkClass}>How it works</NavLink>
          {user && (
            <>
              <NavLink to="/claims" className={linkClass}>Claims</NavLink>
              <NavLink to="/chats" className={linkClass}>Chats</NavLink>
              <NavLink to="/notifications" className={linkClass}>Notifications</NavLink>
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>
            </>
          )}
          {isAdmin && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/post" className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white">Post item</Link>
              <button
                type="button"
                onClick={() => { logout(); navigate('/'); }}
                className="rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-200">Log in</Link>
              <Link to="/register" className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
