import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send, Smile } from 'lucide-react';
import { postService } from '../services/postService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useFeed } from '../context/FeedContext.jsx';

export function PostCard({ post, onChange }) {
  const { updatePost } = useFeed();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const syncPost = (updatedPost) => {
    onChange?.(updatedPost);
    updatePost(updatedPost);
  };

  const handleLike = async () => {
    try {
      const action = post.hasLiked ? postService.unlike : postService.like;
      const { post: updated } = await action(post.id);
      syncPost(updated);
    } catch (error) {
      console.error('Failed to update like', error);
    }
  };

  const handleComment = async (event) => {
    event.preventDefault();
    if (!commentText.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const { post: updated } = await postService.comment(post.id, { text: commentText.trim() });
      syncPost(updated);
      setCommentText('');
    } catch (error) {
      console.error('Failed to add comment', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-divider bg-card shadow-card">
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${post.user.id}`} className="rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 p-[2px]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-sm font-semibold uppercase">
              {post.user.username.slice(0, 2)}
            </div>
          </Link>
          <div>
            <Link to={`/profile/${post.user.id}`} className="text-sm font-semibold text-primary">
              {post.user.username}
            </Link>
            <p className="text-xs text-secondary">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--hover-surface)]">
          <MoreHorizontal className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </header>

      <div className="bg-app">
        <img
          src={post.imageUrl}
          alt={post.caption || 'Post image'}
          className="aspect-square w-full object-cover"
        />
      </div>

      <div className="space-y-4 px-4 pb-4 pt-3 text-sm">
        <div className="flex items-center justify-between text-secondary">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={post.hasLiked}
              className="transition-transform duration-150 hover:scale-95"
            >
              <Heart
                className={`h-6 w-6 ${post.hasLiked ? 'fill-brand-like text-brand-like' : ''}`}
                strokeWidth={1.7}
              />
            </button>
            <button type="button" className="transition-transform duration-150 hover:scale-95">
              <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
            </button>
            <button type="button" className="transition-transform duration-150 hover:scale-95">
              <Send className="h-6 w-6" strokeWidth={1.7} />
            </button>
          </div>
          <button type="button" className="transition-transform duration-150 hover:scale-95">
            <Bookmark className="h-6 w-6" strokeWidth={1.7} />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-primary">{post.likeCount.toLocaleString()} likes</p>
          {post.caption && (
            <p className="text-sm text-primary">
              <span className="font-semibold">{post.user.username}</span> {post.caption}
            </p>
          )}
          {post.comments.length > 0 && (
            <button type="button" className="text-xs font-medium text-secondary">
              View all {post.comments.length} comments
            </button>
          )}
          {post.comments.slice(-2).map((comment) => {
            const commenter = typeof comment.user === 'object' && comment.user !== null ? comment.user : null;
            return (
              <div key={comment.id} className="flex items-start gap-2 text-sm text-primary">
                <span className="font-semibold">{commenter?.username || 'User'}</span>
                <span className="text-secondary">{comment.text}</span>
              </div>
            );
          })}
          <p className="text-xs uppercase tracking-wide text-secondary">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>

        <form onSubmit={handleComment} className="flex items-center gap-3 border-t border-divider pt-3 text-sm">
          <button type="button" className="text-secondary">
            <Smile className="h-5 w-5" strokeWidth={1.7} />
          </button>
          <input
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-primary placeholder:text-secondary focus:outline-none"
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting || !commentText.trim()}
            className="text-sm font-semibold text-brand-blue disabled:text-secondary"
          >
            Post
          </button>
        </form>
        {post.user.id === user?.id && (
          <p className="text-xs text-secondary">You posted this</p>
        )}
      </div>
    </article>
  );
}
