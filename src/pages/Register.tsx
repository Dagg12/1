import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    const res = await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
    if (res.success) navigate('/');
    else setError(res.error || 'Registration failed');
  };

  return (
    <div className="min-h-screen bg-brand-soft flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="font-display text-2xl font-bold text-center mb-6">Create Account</h1>
        <form onSubmit={handle} className="space-y-3">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          {['name', 'email', 'phone', 'password', 'confirm'].map(f => (
            <div key={f}>
              <label className="block text-sm font-medium mb-1 capitalize">{f === 'confirm' ? 'Confirm Password' : f}</label>
              <input
                type={f.includes('password') || f === 'confirm' ? 'password' : f === 'email' ? 'email' : 'text'}
                required
                value={(form as any)[f]}
                onChange={e => setForm({ ...form, [f]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-brand-orange outline-none"
              />
            </div>
          ))}
          <button type="submit" className="w-full bg-brand-orange text-white py-3 rounded-xl font-semibold mt-2">Register</button>
        </form>
        <p className="text-center text-sm mt-4">Already have an account? <Link to="/login" className="text-brand-orange">Login</Link></p>
      </div>
    </div>
  );
}
