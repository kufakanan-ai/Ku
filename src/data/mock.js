// Placeholder data so the UI works before the backend feeds /events.
// Replace with a Firestore listener on the "events" collection.

export const sports = [
  { id: 'football', label: 'Football', icon: '⚽' },
  { id: 'basketball', label: 'Basketball', icon: '🏀' },
  { id: 'tennis', label: 'Tennis', icon: '🎾' },
  { id: 'hockey', label: 'Ice Hockey', icon: '🏒' },
  { id: 'volleyball', label: 'Volleyball', icon: '🏐' },
  { id: 'esports', label: 'Esports', icon: '🎮' },
];

export const timeFilters = ['All', 'Today', '1h', '3h', '6h', '12h'];

export const matches = [
  { id: 'm1', sport: 'football', league: 'Ethiopian Premier League', home: 'Saint George', away: 'Fasil Kenema', time: '16:00', live: true, minute: 34, odds: { '1': 1.85, X: 3.2, '2': 4.1 } },
  { id: 'm2', sport: 'football', league: 'Ethiopian Premier League', home: 'Bahir Dar Kenema', away: 'Hawassa City', time: '18:30', live: false, odds: { '1': 2.1, X: 3.0, '2': 3.4 } },
  { id: 'm3', sport: 'football', league: 'Premier League', home: 'Team A', away: 'Team B', time: '19:00', live: false, odds: { '1': 1.65, X: 3.8, '2': 5.2 } },
  { id: 'm4', sport: 'basketball', league: 'League Night', home: 'Lions', away: 'Wolves', time: '20:15', live: true, minute: 12, odds: { '1': 1.9, X: null, '2': 1.9 } },
  { id: 'm5', sport: 'tennis', league: 'Open Qualifiers', home: 'Player One', away: 'Player Two', time: '14:00', live: false, odds: { '1': 1.45, X: null, '2': 2.7 } },
  { id: 'm6', sport: 'esports', league: 'Online Cup', home: 'Team Alpha', away: 'Team Omega', time: '21:00', live: false, odds: { '1': 1.7, X: null, '2': 2.15 } },
];

// Casino thumbnails only. Payout settings (RTP) live on the server and are never sent to the browser.
export const casinoGames = [
  { id: 'g1', title: 'Lucky Spin', tint: '#ffc107' },
  { id: 'g2', title: 'Aviator Jet', tint: '#ef5350' },
  { id: 'g3', title: 'Royal Blackjack', tint: '#26a69a' },
  { id: 'g4', title: 'Roulette Live', tint: '#7e57c2' },
  { id: 'g5', title: 'Fruit Rush', tint: '#ff7043' },
  { id: 'g6', title: 'Dice Duel', tint: '#42a5f5' },
];
