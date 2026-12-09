# Settings tab – API integration

## Where the files go
Copy everything in `settings/` over your existing Settings folder (the one that
holds `Settings.jsx`). The `api/` sub-folder must sit next to `Settings.jsx`:

    <your settings folder>/
      Settings.jsx            (updated)
      Organization.jsx        (NEW – organization section, moved out of Settings.jsx)
      Profile.jsx             (updated)
      Security.jsx            (updated)
      APIKeys.jsx             (updated)
      Users.jsx               (updated)
      RecentActivity.jsx      (updated – modal shell kept, list now from API)
      RecentActivityContent.jsx (NEW – shared by Settings.jsx + RecentActivity.jsx)
      FeedbackModal.jsx       (unchanged – no feedback endpoint exists)
      settingsUtils.js        (NEW – date / user-agent / clipboard helpers)
      api/
        settingsHttp.js       (NEW – shared axios helpers, token, error handling)
        settingsApi.js        (NEW – profile, activity, password, 2FA, sessions)
        organizationApi.js    (NEW)
        usersApi.js           (NEW)
        apiKeysApi.js         (updated – now on the shared helper, same 3 functions)

`settingsHttp.js` imports `../../../config/Config` (same path your original
`apiKeysApi.js` used). If your folder is at a different depth, change that one line.
`config.BASE_URL` must include `/api/v1`.

## Endpoint -> UI map
| UI | Endpoint |
|---|---|
| Profile load / save | GET / PATCH `/settings/profile` |
| Recent Activity | GET `/settings/activity` (limit/offset, "Load more") |
| Change password | POST `/settings/change-password` |
| 2FA status / enable / verify / disable | GET `/settings/2fa/status`, POST `/settings/2fa/setup`, `/verify`, `/disable` |
| Active sessions, Revoke, Revoke All | GET `/settings/sessions`, DELETE `/settings/sessions/{id}`, POST `/settings/sessions/logout-all` |
| Organization | GET / PATCH `/organization` |
| API Keys | GET / POST `/api-keys`, DELETE `/api-keys/{id}` |
| Users | GET / POST `/users`, PATCH `/users/{id}` |

## No backend changes
Everything works against the backend exactly as it is. Nothing in `backend-patch` is needed (removed).
Organization form edits name, contact email and phone (what `PATCH /organization` supports).

## Things that behave differently from the old mock UI (backend limits)
- **Users – Invite:** `POST /users` requires phone + password and sends no email.
  The form now has phone fields and a generated temporary password; after creating,
  the credentials are shown once so you can share them.
- **Users – Remove:** there is no DELETE endpoint, so "Remove" became
  Deactivate / Activate. Role can be switched User/Admin from the dropdown.
- **Organization – Website / Allowed Email Domains / Region:** removed (backend has no fields for them).
- **Organization – "+ New Organization":** removed. Only superadmin can create
  organizations (`POST /organizations`) and it needs a first-admin account.
- **API keys:** the full key is returned only once at creation (shown in a green
  banner); afterwards only the prefix is available. Keys are `Jeeva_...`.
  API-key endpoints are `ADMIN` role only (superadmin gets 403).
- **Sessions:** "This device" is detected from the `sid` in your access token and
  can't be revoked from here; Revoke All signs out every *other* device.
- **FeedbackModal:** the backend has no feedback endpoint, so it is unchanged
  (note its textarea is pre-filled with "Dashboard filters are confusing").
