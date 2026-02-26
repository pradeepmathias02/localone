import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();

  const submit = async (event) => {
    event.preventDefault();
    try {
      const result = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(form) });
      loginWithToken(result.token, result.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  const googleLogin = () => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    window.location.href = `${apiUrl}/auth/google`;
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-3">
        <h1 className="text-2xl font-bold text-yellow-300">Login</h1>
        <input className="w-full rounded-lg bg-black px-3 py-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full rounded-lg bg-black px-3 py-2" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className="w-full rounded-lg bg-yellow-400 py-2 font-semibold text-black">Login</button>
        <button type="button" onClick={googleLogin} className="w-full rounded-lg border border-yellow-400 py-2 text-yellow-300 hover:bg-yellow-500/20">Continue with Google</button>
        <p className="text-sm text-yellow-100">No account? <Link to="/signup" className="text-yellow-400">Sign up</Link></p>
      </form>
    </div>
  );
};
