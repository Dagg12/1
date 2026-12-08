import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate(user.role === 'admin' ? '/admin' : user.role === 'driver' ? '/driver' : '/', { replace: true });
    }
  }, [loading, navigate, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.success) {
      navigate(res.role === 'admin' ? '/admin' : res.role === 'driver' ? '/driver' : '/');
    } else {
      setError(res.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-brand-soft flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <img src={`${import.meta.env.BASE_URL}logo/icon.svg`} alt="Asante" className="w-14 h-14 mx-auto mb-3" />
          <h1 className="font-display text-2xl font-bold">Welcome back</h1>
          <p className="text-gray-600 text-sm">Sign in to Asante Eatery</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-orange"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-orange"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading || submitting}
            className="w-full bg-brand-orange text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 p-4 bg-brand-soft rounded-xl text-sm">
          <p className="font-medium mb-2">Demo accounts:</p>
          <ul className="space-y-1 text-gray-600">
            <li>Customer: customer@demo.com / demo123</li>
            <li>Driver: driver@demo.com / demo123</li>
            <li>Admin: admin@demo.com / demo123</li>
          </ul>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          No account? <Link to="/register" className="text-brand-orange font-medium">Register</Link>
        </p>
      </div>
    </div>
  );
}
