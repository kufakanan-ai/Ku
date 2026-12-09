import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function SideMenu({ open, onClose }) {
  const { profile, logout } = useAuth();
  const role = profile?.role;
  const items = [
    { to: '/', label: 'Sports' },
    { to: '/live', label: 'Live' },
    { to: '/esports', label: 'Esports' },
    { to: '/casino', label: 'Casino' },
    ...(role && role !== 'customer' ? [{ to: '/agent', label: 'Agent dashboard' }] : []),
    ...(role === 'subadmin' || role === 'superadmin' ? [{ to: '/admin', label: 'Admin dashboard' }] : []),
  ];

  return (
    <>
      <div className={'scrim' + (open ? ' show' : '')} onClick={onClose} />
      <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Close menu">✕</button>
        <ul>
          {items.map((i) => (
            <li key={i.to}>
              <Link to={i.to} onClick={onClose}>{i.label}</Link>
            </li>
          ))}
          {profile && (
            <li>
              <button type="button" className="linklike" onClick={() => { logout(); onClose(); }}>Log out</button>
            </li>
          )}
        </ul>
      </aside>
    </>
  );
}
