import { PostCard } from '../components/PostCard.jsx';
import { FeedEmptyState } from '../components/FeedEmptyState.jsx';
import { useFeed } from '../context/FeedContext.jsx';
import { StoryRail } from '../components/StoryRail.jsx';

export function FeedPage() {
  const { posts, loading } = useFeed();

  return (
    <div className="w-full max-w-column space-y-6">
      <StoryRail />
      {loading ? (
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="h-[550px] animate-pulse rounded-2xl bg-card" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <FeedEmptyState />
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
