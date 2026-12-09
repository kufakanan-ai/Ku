import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import SideMenu from './components/SideMenu.jsx';
import QuickSlip from './components/QuickSlip.jsx';
import Sports from './pages/Sports.jsx';
import Casino from './pages/Casino.jsx';
import Login from './pages/Login.jsx';
import Account from './pages/Account.jsx';
import Panel from './pages/Panel.jsx';
import { useAuth } from './context/AuthContext.jsx';

function RequireRole({ roles, children }) {
  const { profile, loading } = useAuth();
  if (loading) return <p className="empty">Loading…</p>;
  if (!profile || !roles.includes(profile.role)) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <Header />
      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="content">
        <Routes>
          <Route path="/" element={<Sports mode="sports" />} />
          <Route path="/live" element={<Sports mode="live" />} />
          <Route path="/esports" element={<Sports mode="esports" />} />
          <Route path="/casino" element={<Casino />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route
            path="/agent"
            element={
              <RequireRole roles={['agent', 'subadmin', 'superadmin']}>
                <Panel title="Agent dashboard" items={['Coin requests from customers', 'Send coins to a customer', 'Withdrawal requests', 'My customers']} />
              </RequireRole>
            }
          />
          <Route
            path="/admin"
            element={
              <RequireRole roles={['subadmin', 'superadmin']}>
                <Panel title="Admin dashboard" items={['Live monitoring: bets per minute, exposure', 'Agents and their coin balances', 'Give coins to an agent (super admin)', 'Matches and odds', 'Casino game settings (server side)']} />
              </RequireRole>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <QuickSlip />
      <BottomNav onMenu={() => setMenuOpen(true)} />
    </div>
  );
}
