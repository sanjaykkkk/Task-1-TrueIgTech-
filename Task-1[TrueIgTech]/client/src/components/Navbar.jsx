import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <Link to="/" className="text-lg font-semibold">Ignogram</Link>
        {isAuthenticated ? (
          <nav className="flex items-center gap-4 text-sm">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'text-sky-400' : 'text-slate-300')}>
              Feed
            </NavLink>
            <NavLink to="/create" className={({ isActive }) => (isActive ? 'text-sky-400' : 'text-slate-300')}>
              Create
            </NavLink>
            <NavLink
              to={`/profile/${user?.id || 'me'}`}
              className={({ isActive }) => (isActive ? 'text-sky-400' : 'text-slate-300')}
            >
              Profile
            </NavLink>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-slate-700 px-3 py-1 text-slate-300 hover:border-slate-500"
            >
              Logout
            </button>
          </nav>
        ) : (
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Link to="/login">Login</Link>
            <Link to="/signup" className="rounded-md border border-slate-700 px-3 py-1">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
