import { casinoGames } from '../data/mock.js';

export default function Casino() {
  return (
    <>
      <h1 className="h1">Casino</h1>
      <div className="grid">
        {casinoGames.map((g) => (
          <button key={g.id} type="button" className="game" style={{ '--tint': g.tint }}>
            <span className="game-art" aria-hidden="true" />
            {g.title}
          </button>
        ))}
      </div>
      <p className="empty">Games open once the casino server is connected.</p>
    </>
  );
}
