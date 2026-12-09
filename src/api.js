// Everything that moves coins or settles bets must run on the server (Cloud Functions).
// The browser only asks; the server checks the balance, the odds and the user's role.
// These stubs show where those calls go once the functions exist (see README roadmap).

export async function placeBet(/* { picks, stake } */) {
  throw new Error('Betting is not connected to the server yet.');
}

export async function requestCoins(/* { agentId, amount, slipRef } */) {
  throw new Error('Coin requests are not connected to the server yet.');
}
