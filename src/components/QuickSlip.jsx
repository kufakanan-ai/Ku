import { useState } from 'react';
import { useSlip } from '../context/SlipContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { placeBet } from '../api.js';

export default function QuickSlip() {
  const { picks, remove, clear, totalOdds } = useSlip();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [stake, setStake] = useState('');
  const [msg, setMsg] = useState('');

  if (picks.length === 0) return null;

  const stakeNum = Number(stake) || 0;

  const submit = async () => {
    setMsg('');
    if (!user) return setMsg('Log in to place a bet.');
    if (stakeNum <= 0) return setMsg('Enter a stake in coins.');
    try {
      await placeBet({ picks, stake: stakeNum });
      clear();
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <section className="slip" aria-label="Bet slip">
      <button type="button" className="slip-bar" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="badge">{picks.length}</span>
        Bet slip
        <span className="slip-odds">{totalOdds.toFixed(2)}</span>
      </button>
      {open && (
        <div className="slip-body">
          <ul>
            {picks.map((p) => (
              <li key={p.matchId}>
                <div>
                  <strong>{p.pick}</strong> @ {p.odd.toFixed(2)}
                  <small>{p.match}</small>
                </div>
                <button type="button" className="linklike" onClick={() => remove(p.matchId)} aria-label={`Remove ${p.match}`}>✕</button>
              </li>
            ))}
          </ul>
          <label className="field">
            Stake (coins)
            <input type="number" inputMode="numeric" min="1" value={stake} onChange={(e) => setStake(e.target.value)} />
          </label>
          <p className="win">Possible win: <strong>{(stakeNum * totalOdds).toFixed(2)}</strong> coins</p>
          {msg && <p className="error" role="alert">{msg}</p>}
          <button type="button" className="btn btn-gold block" onClick={submit}>Place bet</button>
        </div>
      )}
    </section>
  );
}
