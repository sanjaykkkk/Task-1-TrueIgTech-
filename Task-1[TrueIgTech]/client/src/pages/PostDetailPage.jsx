import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send, Smile } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { postService } from '../services/postService.js';
import { useAuth } from '../context/AuthContext.jsx';

export function PostDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchPost() {
      setLoading(true);
      setError('');
      try {
        const { post: fetchedPost } = await postService.getById(id);
        if (!isMounted) return;
        setPost(fetchedPost);
      } catch (err) {
        if (!isMounted) return;
        setError(err.response?.data?.message || 'Unable to load post');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPost();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleLike = async () => {
    if (!post) return;
    try {
      const action = post.hasLiked ? postService.unlike : postService.like;
      const { post: updated } = await action(post.id);
      setPost(updated);
    } catch (err) {
      console.error('Failed to update like', err);
    }
  };

  const handleComment = async (event) => {
    event.preventDefault();
    if (!post || !commentText.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const { post: updated } = await postService.comment(post.id, { text: commentText.trim() });
      setPost(updated);
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-5xl">
      {loading ? (
        <div className="h-[600px] animate-pulse rounded-2xl bg-card" />
      ) : error ? (
        <p className="rounded-2xl border border-brand-like/30 bg-brand-like/10 p-4 text-sm text-brand-like">{error}</p>
      ) : post ? (
        <div className="grid gap-[1px] overflow-hidden rounded-2xl border border-divider bg-[var(--border-color)]/40 shadow-card lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="bg-black">
            <img src={post.imageUrl} alt={post.caption || 'Post image'} className="h-full w-full object-contain" />
          </div>
          <div className="flex min-h-[480px] flex-col bg-card">
            <header className="flex items-center justify-between border-b border-divider px-4 py-3">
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

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: 'thin' }}>
              {post.caption && (
                <div className="flex items-start gap-3 text-sm text-primary">
                  <span className="font-semibold">{post.user.username}</span>
                  <span>{post.caption}</span>
                </div>
              )}
              {post.comments.map((comment) => {
                const commenter = typeof comment.user === 'object' && comment.user !== null ? comment.user : null;
                return (
                  <div key={comment.id} className="flex items-start gap-3 text-sm text-primary">
                    <span className="font-semibold">{commenter?.username || 'User'}</span>
                    <span className="text-secondary">{comment.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 border-t border-divider px-4 py-3">
              <div className="flex items-center justify-between text-secondary">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleLike}
                    aria-pressed={post.hasLiked}
                    className="transition-transform hover:scale-95"
                  >
                    <Heart
                      className={`h-6 w-6 ${post.hasLiked ? 'fill-brand-like text-brand-like' : ''}`}
                      strokeWidth={1.7}
                    />
                  </button>
                  <button type="button" className="transition-transform hover:scale-95">
                    <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
                  </button>
                  <button type="button" className="transition-transform hover:scale-95">
                    <Send className="h-6 w-6" strokeWidth={1.7} />
                  </button>
                </div>
                <button type="button" className="transition-transform hover:scale-95">
                  <Bookmark className="h-6 w-6" strokeWidth={1.7} />
                </button>
              </div>
              <p className="text-sm font-semibold text-primary">{post.likeCount.toLocaleString()} likes</p>
              <p className="text-xs uppercase tracking-wide text-secondary">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>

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
          </div>
        </div>
      ) : null}
    </div>
  );
}
