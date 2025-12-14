import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import illustrationUrl from '../assets/social-illustration.svg';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      const redirectTo = location.state?.from?.pathname || '/';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to log in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-app px-4">
      <div className="flex w-full max-w-5xl items-center gap-16">
        <div className="relative hidden flex-1 items-center justify-center lg:flex">
          <div className="absolute inset-12 -z-10 rounded-[40px] bg-brand-blue/10 blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[40px] border border-divider bg-card p-8 shadow-card">
            <img src={illustrationUrl} alt="SanjayGram preview" className="w-[380px] max-w-full" loading="lazy" />
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm space-y-4">
          <div className="rounded-2xl border border-divider bg-card px-10 py-8 text-center shadow-card">
            <h1 className="text-3xl font-semibold tracking-tight text-primary">SanjayGram</h1>
            <p className="mt-2 text-sm text-secondary">Log in to see photos and videos from your friends.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-input px-3 py-2 text-sm text-primary placeholder:text-secondary focus:border-brand-blue"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-input px-3 py-2 text-sm text-primary placeholder:text-secondary focus:border-brand-blue"
              />
              {error && <p className="text-sm text-brand-like">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white transition hover:bg-brand-blueHover disabled:opacity-40"
                disabled={loading}
              >
                {loading ? 'Logging in…' : 'Log In'}
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3 text-sm">
              <button type="button" className="font-semibold text-brand-blue hover:text-brand-blueHover">
                Log in with Facebook
              </button>
              <button type="button" className="text-xs font-medium text-secondary hover:text-primary">
                Forgot password?
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-divider bg-card py-6 text-center text-sm text-primary shadow-card">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-semibold text-brand-blue">
              Sign up
            </Link>
          </div>

          <div className="text-center text-xs text-secondary">
            Get the app · App Store · Google Play
          </div>
        </div>
      </div>
    </div>
  );
}
