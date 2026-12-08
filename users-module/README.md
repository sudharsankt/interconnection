# Users, Profiles & Follows Module

Standalone module folder for **Meshly** (`Interconnection-main`) containing the **Users, Profiles & Follows** feature across `client/` and `server/`, wired directly into the main application's shared database, authentication, Socket.IO presence, and UI components.

## Structure

- `server/src/routes/usersRoutes.ts` — Express router (`GET /`, `GET /online`, `PUT /profile`, `GET /:id`, `POST /:id/follow`, `DELETE /:id/follow`)
- `server/src/controllers/usersController.ts` — Route handlers using injected `db`, socket presence, post service, notification service, upload helpers, and validation helpers
- `client/src/pages/ProfilePage.tsx` — User profile view, inline profile/avatar editor, follow/unfollow toggle, and user post list
- `client/src/pages/ConnectedUsersPage.tsx` — Network directory with live online status, search, filter, and follow actions
