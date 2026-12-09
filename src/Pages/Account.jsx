import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Account() {
  const { user, profile, loading, logout } = useAuth();
  if (loading) return <p className="empty">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <h1 className="h1">My account</h1>
      <div className="card">
        <p className="muted">{user.email}</p>
        <p className="coins">{profile ? profile.coins : 0} <span>coins</span></p>
        <p className="muted">To add coins, pay your agent and send them your bank slip. Your agent sends the coins to your account.</p>
        <div className="row">
          <button type="button" className="btn btn-gold" disabled>Ask agent for coins</button>
          <button type="button" className="btn btn-dark" disabled>Withdraw</button>
        </div>
      </div>
      {profile && profile.role !== 'customer' && <p><Link to="/agent">Open agent dashboard</Link></p>}
      <button type="button" className="linklike" onClick={logout}>Log out</button>
    </>
  );
}
