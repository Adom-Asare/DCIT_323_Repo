/**
 * Bottom navigation for phones (hidden on desktop).
 * The centre "+" button is the main action: post an item.
 */
import { NavLink } from 'react-router';

const item = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center py-2 text-xs ${isActive ? 'font-semibold text-gray-900' : 'text-gray-500'}`;

export default function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-gray-200 bg-white md:hidden" aria-label="Mobile">
      <NavLink to="/" end className={item}><span aria-hidden>🏠</span>Home</NavLink>
      <NavLink to="/browse" className={item}><span aria-hidden>🔍</span>Browse</NavLink>
      <NavLink
        to="/post"
        className="-mt-5 flex h-14 w-14 items-center justify-center self-center rounded-full bg-gray-900 text-2xl text-white shadow-lg"
        aria-label="Post an item"
      >
        +
      </NavLink>
      <NavLink to="/chats" className={item}><span aria-hidden>💬</span>Chats</NavLink>
      <NavLink to="/profile" className={item}><span aria-hidden>👤</span>Profile</NavLink>
    </nav>
  );
}
