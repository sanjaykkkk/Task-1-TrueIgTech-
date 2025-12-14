import { NavLink } from 'react-router-dom';
import { Compass, Heart, Home, PlusSquare, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import clsx from 'clsx';

export function BottomNav() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-divider bg-card/95 py-2 shadow-card backdrop-blur md:hidden">
      <nav className="mx-auto flex w-full max-w-md items-center justify-between px-6 text-secondary">
        <MobileNavLink to="/" icon={Home} label="Home" />
        <MobileNavLink to="/explore" icon={Compass} label="Explore" />
        <MobileNavLink to="/create" icon={PlusSquare} label="Create" />
        <MobileNavLink to="/notifications" icon={Heart} label="Notifications" />
        <MobileNavLink to={`/profile/${user.id}`} icon={User} label="Profile" />
      </nav>
    </div>
  );
}

function MobileNavLink({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          'flex h-10 w-10 items-center justify-center rounded-full transition',
          isActive ? 'text-primary' : 'hover:bg-[var(--hover-surface)]'
        )
      }
      aria-label={label}
    >
      <Icon className="h-5 w-5" strokeWidth={1.5} />
    </NavLink>
  );
}
