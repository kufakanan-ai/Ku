import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/casino', label: 'Casino', icon: '🎰' },
  { to: '/live', label: 'Live', icon: '📡' },
  { to: '/', label: 'Sports', icon: '⚽', end: true },
  { to: '/esports', label: 'Esports', icon: '🎮' },
  { to: '/account', label: 'Account', icon: '👤' },
];

export default function BottomNav({ onMenu }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>
          <span className="tab-icon" aria-hidden="true">{t.icon}</span>
          {t.label}
        </NavLink>
      ))}
      <button type="button" className="tab" onClick={onMenu}>
        <span className="tab-icon" aria-hidden="true">☰</span>
        Menu
      </button>
    </nav>
  );
}
