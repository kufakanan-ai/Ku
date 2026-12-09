import { createContext, useContext, useState } from 'react';

const SlipContext = createContext(null);
export const useSlip = () => useContext(SlipContext);

export function SlipProvider({ children }) {
  const [picks, setPicks] = useState([]); // { matchId, match, pick, odd }

  const has = (matchId, pick) => picks.some((p) => p.matchId === matchId && p.pick === pick);

  // One pick per match: tapping the same odd removes it, another odd replaces it.
  const toggle = (match, pick, odd) => {
    setPicks((prev) => {
      const same = prev.find((p) => p.matchId === match.id && p.pick === pick);
      const rest = prev.filter((p) => p.matchId !== match.id);
      return same ? rest : [...rest, { matchId: match.id, match: `${match.home} vs ${match.away}`, pick, odd }];
    });
  };

  const remove = (matchId) => setPicks((prev) => prev.filter((p) => p.matchId !== matchId));
  const clear = () => setPicks([]);
  const totalOdds = picks.reduce((acc, p) => acc * p.odd, 1);

  return (
    <SlipContext.Provider value={{ picks, has, toggle, remove, clear, totalOdds }}>
      {children}
    </SlipContext.Provider>
  );
}
