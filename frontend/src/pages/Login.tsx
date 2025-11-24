import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string })?.from || '/';
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Name and email are required.');
      return;
    }
    login({ name: name.trim(), email: email.trim() });
    addToast('Signed in successfully', 'success');
    navigate(redirectTo);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-10">
        <div className="card p-6 space-y-4">
          <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-semibold text-gray-700">Name</label>
              <input
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button type="submit" className="btn-primary w-full rounded-lg px-4 py-3 text-sm font-semibold">
              Continue
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;
