# AKbet

Mobile-first sports betting and casino web app for Ethiopia. Customers play with coins, agents sell coins to customers, and the super admin supplies coins to agents.

This repository holds the **web front end** (React + Vite). Firebase handles login and data. Vercel hosts the test site.

## Status

Starter scaffold. Working now: layout, sports lists with search and filters, bet slip, casino grid, email login and registration, side menu, role-protected agent and admin pages (placeholders). Sample match data is hard-coded in `src/data/mock.js`.

Not built yet: real match feed, bet placement, coin transfers, casino games, phone login. See the roadmap below.

## Quick start

```bash
npm install
cp .env.example .env.local     # then add your Firebase web app keys
npm run dev
```

Open the local address Vite prints. The app runs without Firebase keys, but login stays disabled until they are set.

## Environment variables

| Name | Where to find it |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase console > Project settings > Your apps |
| `VITE_FIREBASE_AUTH_DOMAIN` | same |
| `VITE_FIREBASE_PROJECT_ID` | same (`fir-machine-ee799`) |
| `VITE_FIREBASE_STORAGE_BUCKET` | same |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | same |
| `VITE_FIREBASE_APP_ID` | same |

Never commit `.env.local`. It is already in `.gitignore`. On Vercel, add the same variables under Project > Settings > Environment Variables.

## Deploy to Vercel

1. Push this repo to GitHub (commands below).
2. In Vercel choose **Add New > Project**, import the repo. Framework preset: Vite.
3. Add the environment variables, then deploy. `vercel.json` already routes every path to the app.
4. In Firebase console > Authentication > Settings > Authorized domains, add your Vercel domain.

## Push to GitHub

```bash
git init
git add .
git commit -m "AKbet front end starter"
git branch -M main
git remote add origin https://github.com/kufakanan-ai/Ku.git
git push -u origin main
```

## Project layout

```
src/
  App.jsx               routes and page shell
  firebase.js           Firebase setup from env variables
  api.js                server calls (stubs): placeBet, requestCoins
  context/              AuthContext (user + role + coins), SlipContext (bet slip)
  components/           Header, BottomNav, SideMenu, MatchCard, QuickSlip
  pages/                Sports (also Live and Esports), Casino, Login, Account, Panel
  data/mock.js          sample matches and casino tiles
firestore.rules         database security rules
```

## Roles and the coin flow

| Role | Can do |
| --- | --- |
| customer | bet, ask an agent for coins, request withdrawal |
| agent | check bank slips, send coins to customers, pay out withdrawals |
| subadmin (2) | monitor bets, exposure and agent activity |
| superadmin | everything, and gives coins to agents |

1. Customer pays the agent, sends the bank slip, agent checks it and sends coins.
2. Withdrawals go through the agent.
3. Agents get their coins from the super admin.

A user's role is stored in Firestore at `users/{uid}.role`. Customers can only create their own profile as `customer` with 0 coins. Roles and balances change only through the server.

## Security rules for the build

- The browser never changes balances, bets, roles or odds. Those writes are blocked in `firestore.rules` and must go through Cloud Functions (admin SDK), which check the balance, the current odds and the caller's role, and write a record to `transactions` for every coin movement.
- Casino outcomes are decided on the server. The payout setting for each game (currently 85%) lives in server-side config. It is never sent to the browser and never shown to players.
- Deploy the rules: `firebase deploy --only firestore:rules`.

## Roadmap

1. Connect Firebase keys, deploy rules, create the first super admin account by hand in the console.
2. Cloud Functions: `placeBet`, `sendCoins` (agent and admin), `requestWithdrawal`, bet settlement.
3. Match feed into the `events` collection and a live Firestore listener in `Sports.jsx`.
4. Agent and admin dashboards (replace `Panel.jsx`).
5. Casino games served by the backend, with the sub-admin monitoring screen.
6. Phone sign-in, Amharic and Afaan Oromo translations, load testing for about 100,000 daily visitors.

## Design

Palette: gold `#FFC107`, charcoal `#1A1A1A`, off-white `#F5F5F5`. Cards use 8 to 12 px corners. Layout: fixed top header, fixed 6-tab bottom navigation, slide-out menu, quick bet slip above the navigation bar. All colors and sizes are variables at the top of `src/styles.css`.
