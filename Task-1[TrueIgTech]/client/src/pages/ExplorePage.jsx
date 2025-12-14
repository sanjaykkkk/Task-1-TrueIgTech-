import { useEffect, useMemo, useState } from 'react';
import { Loader2, Search, UserCheck, UserPlus } from 'lucide-react';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { userService } from '../services/userService.js';
import { useAuth } from '../context/AuthContext.jsx';
import illustrationUrl from '../assets/social-illustration.svg';

export function ExplorePage() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 400);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [pendingUserId, setPendingUserId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    if (!debouncedQuery) {
      setResults([]);
      setStatus('idle');
      setError('');
      return () => {
        cancelled = true;
      };
    }

    setStatus('loading');
    setError('');

    userService
      .search(debouncedQuery)
      .then((data) => {
        if (!cancelled) {
          setResults(data.users);
          setStatus('success');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Unable to search right now. Please try again.');
          setResults([]);
          setStatus('error');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const emptyStateMessage = useMemo(() => {
    if (status === 'idle') {
      return 'Start typing to discover new people on SanjayGram.';
    }
    if (status === 'success' && results.length === 0) {
      return 'No profiles match that search yet. Try a different name or email.';
    }
    if (status === 'error') {
      return error;
    }
    return '';
  }, [status, results.length, error]);

  const handleFollowToggle = async (profile) => {
    if (!user) {
      return;
    }

    try {
      setPendingUserId(profile.id);

      const action = profile.isFollowing ? userService.unfollow : userService.follow;
      const { user: updated } = await action(profile.id);

      setResults((prev) =>
        prev.map((entry) =>
          entry.id === profile.id
            ? {
                ...entry,
                isFollowing: updated.isFollowing,
                followersCount: updated.followersCount,
              }
            : entry
        )
      );
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update follow status.');
    } finally {
      setPendingUserId(null);
    }
  };

  return (
    <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-center">
      <section className="w-full max-w-xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Discover</p>
          <h1 className="text-3xl font-semibold text-primary">Find people to follow</h1>
          <p className="text-sm text-secondary">
            Search for creators, friends, or accounts by username or email and start growing your feed.
          </p>
        </header>

        <div className="space-y-4">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Search SanjayGram</label>
          <div className="flex items-center gap-3 rounded-2xl border border-divider bg-card px-4 py-3 shadow-card">
            <Search className="h-5 w-5 text-secondary" strokeWidth={1.5} />
            <input
              type="search"
              placeholder="Search by username or email"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent text-sm text-primary placeholder:text-secondary focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          {status === 'loading' && (
            <div className="flex items-center gap-2 text-sm text-secondary">
              <Loader2 className="h-4 w-4 animate-spin" /> Searching profiles…
            </div>
          )}

          {error && status === 'success' && (
            <div className="rounded-xl border border-brand-like/30 bg-brand-like/10 px-4 py-3 text-sm text-brand-like">
              {error}
            </div>
          )}

          {emptyStateMessage && status !== 'loading' && (
            <div className="rounded-2xl border border-dashed border-divider bg-card p-8 text-center text-sm text-secondary">
              {emptyStateMessage}
            </div>
          )}

          {status === 'success' && results.length > 0 && (
            <ul className="space-y-3">
              {results.map((profile) => (
                <li
                  key={profile.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-divider bg-card p-4 shadow-card"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-elevated text-base font-semibold uppercase text-primary">
                      {profile.username.slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">{profile.username}</p>
                      <p className="text-xs text-secondary">{profile.email}</p>
                      <p className="text-xs text-muted">
                        {profile.followersCount} follower{profile.followersCount === 1 ? '' : 's'} ·{' '}
                        {profile.followingCount} following
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFollowToggle(profile)}
                    disabled={pendingUserId === profile.id}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-50 ${
                      profile.isFollowing
                        ? 'border border-divider bg-app text-primary hover:bg-elevated'
                        : 'bg-brand-blue text-white hover:bg-brand-blueHover'
                    }`}
                  >
                    {profile.isFollowing ? (
                      <>
                        <UserCheck className="h-4 w-4" strokeWidth={1.5} />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" strokeWidth={1.5} />
                        Follow
                      </>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <aside className="relative hidden h-[520px] w-full max-w-md shrink-0 items-center justify-center overflow-hidden rounded-[40px] border border-divider bg-card shadow-card lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-blue/10 via-transparent to-brand-blue/20" />
        <img src={illustrationUrl} alt="SanjayGram explore" className="relative w-full" loading="lazy" />
      </aside>
    </div>
  );
}
