import { useMemo } from 'react';
import { useFeed } from '../context/FeedContext.jsx';

const FALLBACK_STORIES = [
  { id: '1', username: 'travelogue' },
  { id: '2', username: 'nightscenes' },
  { id: '3', username: 'minimalist' },
  { id: '4', username: 'wildlife' },
  { id: '5', username: 'sunsetclub' },
  { id: '6', username: 'streetlens' },
  { id: '7', username: 'studioart' },
];

export function StoryRail() {
  const { posts } = useFeed();

  const stories = useMemo(() => {
    if (!posts?.length) {
      return FALLBACK_STORIES;
    }

    const unique = new Map();
    posts.forEach((post) => {
      if (!unique.has(post.user.id)) {
        unique.set(post.user.id, { id: post.user.id, username: post.user.username });
      }
    });

    if (unique.size < 5) {
      FALLBACK_STORIES.forEach((item) => {
        if (!unique.has(item.id)) {
          unique.set(item.id, item);
        }
      });
    }

    return Array.from(unique.values()).slice(0, 12);
  }, [posts]);

  return (
    <section className="rounded-2xl border border-divider bg-card px-4 py-3 shadow-card">
      <div
        className="story-rail flex gap-4 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {stories.map((story) => (
          <div key={story.id} className="flex w-20 shrink-0 flex-col items-center gap-2 text-xs">
            <div className="rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 p-[2px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card text-sm font-semibold uppercase">
                {story.username.slice(0, 2)}
              </div>
            </div>
            <span className="truncate text-xs text-primary">{story.username}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
