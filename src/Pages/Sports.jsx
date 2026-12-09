import { useMemo, useState } from 'react';
import MatchCard from '../components/MatchCard.jsx';
import { matches, sports, timeFilters } from '../data/mock.js';

export default function Sports({ mode }) {
  const [sport, setSport] = useState(mode === 'esports' ? 'esports' : 'football');
  const [time, setTime] = useState('All');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return matches.filter((m) => {
      if (mode === 'live' && !m.live) return false;
      if (mode === 'esports' && m.sport !== 'esports') return false;
      if (mode === 'sports' && m.sport !== sport) return false;
      if (q && !(`${m.home} ${m.away} ${m.league}`.toLowerCase().includes(q))) return false;
      return true; // time filters need real start times from the backend
    });
  }, [mode, sport, query]);

  return (
    <>
      <div className="search">
        <input type="search" placeholder="Search teams or leagues" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search" />
      </div>

      {mode === 'sports' && (
        <div className="pills" role="tablist" aria-label="Sports">
          {sports.filter((s) => s.id !== 'esports').map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={sport === s.id} className={'pill dark' + (sport === s.id ? ' on' : '')} onClick={() => setSport(s.id)}>
              <span aria-hidden="true">{s.icon}</span> {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="pills" aria-label="Start time">
        {timeFilters.map((t) => (
          <button key={t} type="button" className={'pill light' + (time === t ? ' on' : '')} onClick={() => setTime(t)}>{t}</button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="empty">No matches here right now. Try another sport or clear the search.</p>
      ) : (
        list.map((m) => <MatchCard key={m.id} match={m} />)
      )}
    </>
  );
}
