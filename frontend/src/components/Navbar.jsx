import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const tabs = [
  { label: 'Dashboard', to: '/' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'Daily Tasks', to: '/tasks' }
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 border-b border-yellow-500/30 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <h1 className="text-lg font-bold text-yellow-400">Mustang Productivity</h1>
        <nav className="flex items-center gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.to}
              to={tab.to}
              className={`rounded-lg px-3 py-2 text-sm transition ${
                pathname === tab.to ? 'bg-yellow-400 text-black' : 'text-yellow-200 hover:bg-yellow-500/20'
              }`}
            >
              {tab.label}
            </Link>
          ))}
          <button onClick={logout} className="rounded-lg border border-yellow-400 px-3 py-2 text-sm hover:bg-yellow-400 hover:text-black">
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};
