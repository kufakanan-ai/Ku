import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login, register, firebaseReady } = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [tab, setTab] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'register') await register(email, password);
      else await login(email, password);
      nav('/account');
    } catch (err) {
      setError(err.code === 'auth/invalid-credential' ? 'Wrong email or password.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card">
      <h1 className="h1">{mode === 'register' ? 'Create your account' : 'Log in'}</h1>
      {!firebaseReady && <p className="error">Firebase is not configured. Copy .env.example to .env.local and add your keys.</p>}

      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'email'} className={tab === 'email' ? 'on' : ''} onClick={() => setTab('email')}>By email</button>
        <button type="button" role="tab" aria-selected={tab === 'phone'} className={tab === 'phone' ? 'on' : ''} onClick={() => setTab('phone')}>By phone</button>
      </div>

      {tab === 'phone' ? (
        <p className="empty">Phone sign-in is coming soon. Use email for now.</p>
      ) : (
        <form onSubmit={submit}>
          <label className="field">
            Email
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field">
            Password
            <input type="password" required minLength={6} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-gold block" disabled={busy || !firebaseReady}>
            {mode === 'register' ? 'Create account' : 'Log in'}
          </button>
        </form>
      )}

      <p className="switch">
        {mode === 'register' ? 'Already have an account?' : 'New to AKbet?'}{' '}
        <button type="button" className="linklike" onClick={() => setMode(mode === 'register' ? 'login' : 'register')}>
          {mode === 'register' ? 'Log in' : 'Register'}
        </button>
      </p>
    </div>
  );
}
