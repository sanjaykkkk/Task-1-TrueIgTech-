import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postService } from '../services/postService.js';
import { useFeed } from '../context/FeedContext.jsx';

export function CreatePostPage() {
  const navigate = useNavigate();
  const { prependPost } = useFeed();
  const [form, setForm] = useState({ imageUrl: '', caption: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.imageUrl) {
      setError('Image URL is required');
      return;
    }

    setLoading(true);
    try {
      const { post } = await postService.create(form);
      prependPost(post);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-divider bg-card shadow-card">
        <header className="border-b border-divider px-6 py-4 text-center text-sm font-semibold text-primary">
          Create new post
        </header>
        <div className="grid gap-6 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-dashed border-divider bg-elevated">
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="Preview" className="aspect-square w-full max-w-md rounded-xl object-cover" />
            ) : (
              <div className="text-center text-sm text-secondary">
                Drop your image URL to preview
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wide text-secondary">Image URL</label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/photo.jpg"
                className="w-full rounded-lg border border-input bg-input px-4 py-2 text-sm text-primary placeholder:text-secondary focus:border-brand-blue"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wide text-secondary">Caption</label>
              <textarea
                name="caption"
                value={form.caption}
                onChange={handleChange}
                rows={6}
                placeholder="Write a caption..."
                className="w-full rounded-lg border border-input bg-input px-4 py-3 text-sm text-primary placeholder:text-secondary focus:border-brand-blue"
              />
            </div>
            {error && <p className="text-sm text-brand-like">{error}</p>}
            <button
              type="submit"
              className="mt-auto rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white transition hover:bg-brand-blueHover disabled:opacity-40"
              disabled={loading}
            >
              {loading ? 'Sharing…' : 'Share'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
