# JeevaAI marketing website (`src/website/`)

The public landing page served at `/` for visitors who are not signed in
(signed-in users are still redirected to their dashboard).

- `LandingPage.jsx` – entry; lazy-loaded from `src/App.jsx`
- `sections/` – one file per page section · `components/` – layout, common and ui pieces
- `data/` – **all copy lives here** (features, FAQ, industries, nav links…) · `animations/` – canvas / three.js engines
- `styles/` – every rule is scoped under `.ravan-site`, so nothing leaks into the app. Dark/light follows the
  app's `html.dark` class and the `JeevaAI-theme` setting.
- Navigation targets: `LOGIN_PATH` and `SIGNUP_PATH` in `data/navigationData.js`.
- Dependencies used: `react-router-dom`, `lucide-react`, `three` (already in the project) and Tailwind utilities.

## Free demo section (`sections/TryDemoSection.jsx`, `demo/`, `styles/demo.css`)
First section on the landing page ("don't read. listen." + Jeeva Premium / Jeeva Duplex cards). It uses the same session API as the
panel's Test-agent: `POST /sessions` → join LiveKit → publish mic → poll `GET /sessions/{id}` for the transcript → `DELETE` on end.
Set the env vars listed in `demo/ENV.example`. Without an agent id the cards run an animated preview only.
To move the section, change its position in `LandingPage.jsx`.
