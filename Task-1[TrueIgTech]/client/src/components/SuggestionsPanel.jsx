import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const STATIC_SUGGESTIONS = [
  { id: '1', username: 'wanderlust', reason: 'New to SanjayGram' },
  { id: '2', username: 'cityscapes', reason: 'Popular' },
  { id: '3', username: 'foodielife', reason: 'Followed by friends' },
  { id: '4', username: 'fitdaily', reason: 'Suggested for you' },
  { id: '5', username: 'designhub', reason: 'Trending' },
];

export function SuggestionsPanel() {
  const { user } = useAuth();

  const suggestions = useMemo(() => STATIC_SUGGESTIONS, []);

  return (
    <div className="sticky top-8 space-y-6 text-sm">
      {user && (
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-elevated text-base font-semibold uppercase">
            {user.username.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary">{user.username}</p>
            <p className="text-xs text-secondary">{user.email}</p>
          </div>
        </div>
      )}

      <div className="space-y-4 rounded-2xl bg-card p-4 shadow-card">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-secondary">
          <span>Suggestions for you</span>
          <button type="button" className="text-xs font-semibold text-primary hover:underline">
            See All
          </button>
        </div>
        <ul className="space-y-3">
          {suggestions.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-elevated text-xs font-semibold uppercase">
                  {item.username.slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{item.username}</p>
                  <p className="text-xs text-secondary">{item.reason}</p>
                </div>
              </div>
              <button type="button" className="text-sm font-semibold text-brand-blue hover:text-brand-blueHover">
                Follow
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-secondary">
        About · Help · Press · API · Jobs · Privacy · Terms · Locations · Language · SanjayGram © {new Date().getFullYear()}
      </p>
    </div>
  );
}
