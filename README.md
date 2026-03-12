# Lamasocial React UI

A React 18 single-page app that mixes a social feed, a mini shop, simple game cards, and auth screens. It is built with Create React App, React Router v6, Redux Toolkit, and React-Bootstrap. Static seed data drives the timeline and product cards so the UI works fully offline.

## Quick Start
- Install dependencies: `npm install`
- Start the dev server: `npm start`
- Open http://localhost:3000 (CRA defaults to port 3000).

> Tested locally with Node 18. If you hit engine issues, upgrade Node or use `nvm install 18 && nvm use 18`.

## App Structure
- `src/App.js` – route shell. Currently mounts `Login` first, then routes for `/Home`, `/Login`, `/Register`. Add more routes for Shop/Games as needed.
- `src/pages/*` – page shells:
  - `home` shows the social feed + sidebar + rightbar.
  - `shop` renders a product carousel (`ShopCard`) and sell card.
  - `games` lists playable game cards (static placeholders).
  - `login` and `register` are Bootstrap forms.
- `src/components/*` – reusable UI (top bar, feed, posts, share box, sidebar, rightbar, shop/game cards).
- `src/dummyData.js` – seed users and posts for the feed and avatars.
- `src/Store/store.js` + `src/reducers/login_reducer.js` – Redux Toolkit slice that stores auth state and demo users.
- Static assets live under `public/assets` (posts, people, flowers, backgrounds, icons).

## Demo Credentials
The login slice ships with two users:
- `user@gmail.com` / `123`
- `user1@gmail.com` / `1234`

After dispatching `login`, successful auth sets `login.isConnected = true` and redirects to `/Home`.

## Available Scripts
- `npm start` – run the dev server with hot reload.
- `npm test` – CRA test runner (Jest + React Testing Library).
- `npm run build` – production build to `build/`.
- `npm run eject` – one-way eject from CRA.

## Feature Highlights
- Social feed with dummy posts, like toggles, and comment counts (`Feed`, `Post`).
- Share composer stub ready to wire to a backend (`Share`).
- Bootstrap-powered navbar, forms, and responsive grids.
- Shop carousel with horizontal scroll cards (`ShopCard`, `SellCard`).
- Static game cards with call-to-action buttons (`GameCard`).
- Basic auth flow managed via Redux Toolkit.

## Routing Notes
- Uses `react-router-dom@6`. Add new pages by extending `<Routes>` in `src/App.js`.
- Current nav links in `Topbar` use `Link` for SPA navigation; some placeholders still point to anchors.

## Styling
- Mix of custom CSS modules per component plus Bootstrap 5 utility classes.
- Background imagery for shop and games pages is configured in their CSS files.

## Next Steps (ideas)
- Wire login/register to a real API; hash passwords.
- Move hard-coded data to a backend or a mock service.
- Add protected routes that respect `login.isConnected`.
- Replace inline assets with a CDN or local import pipeline.

