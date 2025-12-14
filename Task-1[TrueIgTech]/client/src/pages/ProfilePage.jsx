import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { userService } from '../services/userService.js';
import { postService } from '../services/postService.js';

export function ProfilePage() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      setLoading(true);
      setError('');
      try {
        const { user } = await userService.getProfile(id);
        if (!isMounted) return;
        setProfile(user);
        const { posts: userPosts } = await postService.getByUser(user.id);
        if (!isMounted) return;
        setPosts(userPosts);
      } catch (err) {
        if (!isMounted) return;
        setError(err.response?.data?.message || 'Unable to load profile');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleFollowToggle = async () => {
    if (!profile) return;
    setActionLoading(true);
    try {
      const action = profile.isFollowing ? userService.unfollow : userService.follow;
      const { user } = await action(profile.id);
      setProfile(user);
    } catch (err) {
      console.error('Failed to update follow state', err);
    } finally {
      setActionLoading(false);
    }
  };

  const isOwnProfile = profile && currentUser && profile.id === currentUser.id;

  return (
    <div className="w-full max-w-4xl space-y-10">
      {loading ? (
        <div className="space-y-6">
          <div className="h-48 animate-pulse rounded-2xl bg-card" />
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-square animate-pulse rounded-xl bg-card" />
            ))}
          </div>
        </div>
      ) : error ? (
        <p className="rounded-2xl border border-brand-like/30 bg-brand-like/10 p-4 text-sm text-brand-like">{error}</p>
      ) : profile ? (
        <div className="space-y-8">
          <section className="grid gap-8 border-b border-divider pb-10 lg:grid-cols-[200px_1fr]">
            <div className="flex justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-divider bg-card text-3xl font-semibold uppercase text-primary">
                {profile.username.slice(0, 2)}
              </div>
            </div>
            <div className="space-y-5 text-sm text-primary">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-2xl font-semibold text-primary">{profile.username}</h1>
                {!isOwnProfile && (
                  <button
                    type="button"
                    onClick={handleFollowToggle}
                    disabled={actionLoading}
                    className={`rounded-lg px-5 py-1.5 text-sm font-semibold transition ${
                      profile.isFollowing
                        ? 'border border-divider text-primary hover:bg-[var(--hover-surface)]'
                        : 'bg-brand-blue text-white hover:bg-brand-blueHover'
                    }`}
                  >
                    {profile.isFollowing ? 'Following' : 'Follow'}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-6 text-sm">
                <span>
                  <strong>{posts.length}</strong> posts
                </span>
                <span>
                  <strong>{profile.followersCount}</strong> followers
                </span>
                <span>
                  <strong>{profile.followingCount}</strong> following
                </span>
              </div>
              <p className="text-secondary">{profile.email}</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-center gap-8 text-xs font-semibold uppercase tracking-widest text-secondary">
              <span className="flex items-center gap-2 text-primary">
                <span className="h-0.5 w-20 bg-primary" /> Posts
              </span>
            </div>
            {posts.length === 0 ? (
              <div className="rounded-2xl border border-divider bg-card p-16 text-center text-sm text-secondary">
                No posts yet.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {posts.map((post) => (
                  <article key={post.id} className="group relative aspect-square overflow-hidden rounded-xl border border-divider bg-app">
                    <img src={post.imageUrl} alt={post.caption || 'Post image'} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 flex items-center justify-center gap-6 bg-black/30 opacity-0 transition group-hover:opacity-100">
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <Heart className="h-5 w-5" strokeWidth={1.7} /> {post.likeCount}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <MessageCircle className="h-5 w-5" strokeWidth={1.7} /> {post.comments.length}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}
