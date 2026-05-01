import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function App() {
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-2xl mx-auto p-8">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-black">Interview App</h1>
          <button
            onClick={() => setDark((d) => !d)}
            className="px-3 py-1 rounded border border-gray-400 text-black"
          >
            {dark ? 'Light mode' : 'Night mode'}
          </button>
        </header>

        {user ? <Dashboard user={user} /> : <LoginForm onLogin={setUser} />}
      </div>
    </div>
  );
}

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Version': '1.0.0',
        },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Login failed');
      }
      const data = await res.json();
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold text-black">Sign in</h2>
      <div>
        <label className="block text-sm text-black mb-1">Username</label>
        <input
          className="w-full border border-gray-400 rounded px-2 py-1 text-black bg-white"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm text-black mb-1">Password</label>
        <input
          type="password"
          className="w-full border border-gray-400 rounded px-2 py-1 text-black bg-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}

function Dashboard({ user }) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/welcome-image`)
      .then((r) => r.json())
      .then((data) => setImage({ src: data.imageUrl, alt: data.alt }));
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-black">
        Welcome, {user.name}
      </h2>
      <img
        src={image?.src}
        alt={image?.alt || ''}
        className="rounded shadow w-full"
      />
      <p className="text-black">
        You're signed in. The image above should load from the backend.
      </p>
    </div>
  );
}
