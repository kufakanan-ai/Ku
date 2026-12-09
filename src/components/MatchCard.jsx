import { useSlip } from '../context/SlipContext.jsx';

export default function MatchCard({ match }) {
  const { has, toggle } = useSlip();
  const picks = [
    ['1', 'Win 1'],
    ['X', 'Draw'],
    ['2', 'Win 2'],
  ].filter(([key]) => match.odds[key] != null);

  return (
    <article className="match">
      <div className="match-top">
        <span>{match.league}</span>
        {match.live ? <span className="live">Live {match.minute}'</span> : <span>{match.time}</span>}
      </div>
      <div className="teams">
        <strong>{match.home}</strong>
        <strong>{match.away}</strong>
      </div>
      <div className="odds">
        {picks.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={'odd' + (has(match.id, key) ? ' picked' : '')}
            onClick={() => toggle(match, label, match.odds[key])}
            aria-pressed={has(match.id, key)}
          >
            <small>{label}</small>
            {match.odds[key].toFixed(2)}
          </button>
        ))}
      </div>
    </article>
  );
}
