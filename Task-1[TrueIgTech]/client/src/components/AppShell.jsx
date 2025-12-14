import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { SuggestionsPanel } from './SuggestionsPanel.jsx';
import { BottomNav } from './BottomNav.jsx';

export function AppShell() {
  const location = useLocation();
  const hideSuggestions = location.pathname !== '/';

  return (
    <div className="relative min-h-screen bg-app transition-colors">
      <div className="mx-auto flex w-full max-w-feed gap-6 px-4 pb-20 pt-8 md:gap-10 lg:px-8">
        <aside className="hidden w-56 shrink-0 md:block">
          <Sidebar />
        </aside>

        <main className="flex min-w-0 flex-1 justify-center">
          <Outlet />
        </main>

        <aside className="hidden w-72 shrink-0 lg:block">
          {!hideSuggestions && <SuggestionsPanel />}
        </aside>
      </div>

      <BottomNav />
    </div>
  );
}
