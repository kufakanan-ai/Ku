import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, profile } = useAuth();
  return (
    <header className="header">
      <Link to="/" className="logo" aria-label="AKbet home">
        AK<span>bet</span>
      </Link>
      {user ? (
        <Link to="/account" className="balance">{profile ? profile.coins : 0} coins</Link>
      ) : (
        <div className="header-actions">
          <Link to="/login" className="btn btn-dark">Log in</Link>
          <Link to="/login?mode=register" className="btn btn-gold">Register</Link>
        </div>
      )}
    </header>
  );
}
