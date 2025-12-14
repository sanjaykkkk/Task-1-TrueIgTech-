import { NavLink } from 'react-router-dom';
import { Compass, Heart, Home, MessageCircle, Moon, PlusSquare, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import clsx from 'clsx';

const navItems = [
  {
    label: 'Home',
    to: '/',
    icon: Home,
  },
  {
    label: 'Explore',
    to: '/explore',
    icon: Compass,
  },
  {
    label: 'Messages',
    to: '/messages',
    icon: MessageCircle,
  },
  {
    label: 'Notifications',
    to: '/notifications',
    icon: Heart,
  },
  {
    label: 'Create',
    to: '/create',
    icon: PlusSquare,
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();

  return (
    <div className="sticky top-8 flex h-[calc(100vh-4rem)] flex-col justify-between">
      <div className="space-y-8">
        <div className="px-3 text-2xl font-semibold tracking-tight text-primary">SanjayGram</div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-card shadow-card' : 'hover:bg-[var(--hover-surface)]'
                )
              }
            >
              <item.icon className="h-5 w-5" strokeWidth={1.5} />
              <span>{item.label}</span>
            </NavLink>
          ))}
          {user && (
            <NavLink
              to={`/profile/${user.id}`}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-card shadow-card' : 'hover:bg-[var(--hover-surface)]'
                )
              }
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-card text-sm font-semibold uppercase">
                {user.username.slice(0, 1)}
              </div>
              <span>Profile</span>
            </NavLink>
          )}
        </nav>
      </div>
      <div className="space-y-4 px-3">
        <button
          type="button"
          onClick={toggle}
          className="flex w-full items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--hover-surface)]"
        >
          {isDark ? <Sun className="h-5 w-5" strokeWidth={1.5} /> : <Moon className="h-5 w-5" strokeWidth={1.5} />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        {user && (
          <div className="flex items-center gap-3 rounded-2xl border border-divider bg-card px-3 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-elevated text-base font-semibold uppercase">
              {user.username.slice(0, 2)}
            </div>
            <div>
              <p className="text-sm font-semibold text-primary">{user.username}</p>
              <p className="text-xs text-secondary">{user.email}</p>
            </div>
          </div>
        )}
        {user && (
          <button
            type="button"
            onClick={logout}
            className="w-full rounded-full border border-divider bg-card px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-[var(--hover-surface)]"
          >
            Log out
          </button>
        )}
      </div>
    </div>
  );
}
