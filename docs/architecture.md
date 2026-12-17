# Architecture and conventions

## Dependency rules

Code may only import "downwards". These rules keep the shared layers reusable.

```text
web:   app  →  features  →  components / services / hooks / lib / config  →  @ufit/shared
api:   routes  →  modules  →  middlewares / core / config  →  @ufit/shared
       @ufit/pose-engine  →  @ufit/shared/constants   (no other dependencies)
```

- `components/` never imports from `features/` or reads the auth store. Anything that needs the
  signed-in user (sidebar, top bar, guards) lives in `app/`.
- `services/` never imports a feature. Auth plugs into the HTTP client through
  `registerAuthHandlers()` (see `features/auth/session.js`).
- A feature exposes its public surface from `features/<name>/index.js`; other code imports
  from there, not from inside the feature.
- Validation rules live once, in `@ufit/shared/schemas`. The API validates requests with them
  and the web forms validate with the same schemas.
- Pages use MUI components directly. `components/` holds only pieces that add behaviour on top of
  MUI (DynamicForm, DataTable, QueryState, dialogs); a component that would just pass props
  through to MUI is not written.
- Every export must be imported somewhere. Building blocks used inside one file stay private.

## API contract

Base path `/api/v1`. Every response uses one envelope:

```jsonc
// success
{ "success": true, "data": { ... }, "meta": { "page": 1, "limit": 20, "total": 45, "totalPages": 3 } }
// error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "…", "details": [
  { "location": "body", "path": "email", "message": "Enter a valid email address" } ] } }
```

Error codes are in `ERROR_CODES` (`@ufit/shared/constants`). List endpoints accept `page`,
`limit` (max 100), `sort` (`-createdAt,name`, only fields the module allows) and `search`.

## Auth

- **Access token**: a JWT valid for 15 minutes, held in memory by the web app (never
  localStorage) and sent as `Authorization: Bearer …`.
- **Refresh token**: a JWT valid for 7 days, in an httpOnly, `sameSite=strict` cookie scoped to
  `/api/v1/auth`. On page load the web app calls `/auth/refresh` to restore the session.
- On a 401 the HTTP client refreshes once (concurrent failures share that one refresh) and
  retries. If the refresh fails, the session is cleared and the guards send the user to sign-in.
- Signing out bumps `tokenVersion` on the user, which revokes every refresh token they hold.
- Roles: `coach`, `client`. Use `authorize(ROLES.COACH)` on the API and
  `<ProtectedRoute roles={[ROLES.COACH]} />` on the web.

## Adding an API module (e.g. `workouts`)

Copy the shape of `modules/exercises`:

1. **Schemas** in `packages/shared/src/schemas/workout.schema.js` (create / update / list query).
   Keep defaults off the update schema: Zod applies defaults inside `.partial()`.
2. **Model** `workout.model.js` using `schemaOptions()` (timestamps, `id` in JSON, hidden fields).
3. **Service** `workout.service.js`: `createCrudService(Workout, { searchFields, sortable })`,
   plus any extra queries the feature needs.
4. **Controller** `workout.controller.js`: `createCrudController(service, { scope, prepareCreate })`.
   `scope(req, 'read' | 'write')` returns the Mongo filter for the rows this user may see or change.
5. **Routes** `workout.routes.js`: `authenticate`, `authorize(...)`, `validate({ params, query, body })`.
6. Mount it in `routes/index.js`. Add tests to `apps/api/tests`.

Express 5 forwards rejected promises to the error handler, so handlers are plain `async`
functions with no try/catch. Throw `ApiError.*` for anything the user should see.

## Adding a web feature (e.g. `workouts`)

Copy the shape of `features/exercises`:

1. `api/workoutsApi.js`: `createResourceApi('/workouts')` + `createResourceHooks('workouts', api)`
   gives `useList / useCreate / useUpdate / useRemove` with cache invalidation.
2. `config/`: form field configs for `DynamicForm` and column configs for `DataTable`.
3. `components/`: pieces only this feature uses.
4. `pages/WorkoutsPage.jsx`: a default export, composed from shared components.
5. Add the path to `config/routes.js`, a lazy route in `app/router/router.jsx`, and a nav entry
   in `config/navigation.js` (the sidebar and the mobile tab bar both read it).

Styling: colours, radius and type come from the MUI theme (`app/theme.js`). Use theme paths in
`sx` (`'primary.main'`, `'text.secondary'`, `'divider'`) and never hard-code colours. MUI 9 has no
system props: layout props such as `alignItems` go in `sx`; only component props like Stack's
`direction`/`spacing` or Typography's `variant`/`color` are passed directly.

## Camera tracking (pose-engine)

All inference runs on the client's device. The server never receives video.

```text
camera → MediaPipe Pose Landmarker (Web Worker, GPU) → 33 world landmarks per frame
       → createExerciseTracker(poseConfig) → reps or hold time, form cues, per-rep issue counts
       → set summary (+ compressed landmark trace) → API
```

- Each exercise's behaviour is **data**: its `poseConfig` (validated by `poseConfigSchema`)
  says which joint angle to watch, the `rest` and `peak` thresholds, and the form rules. Adding an
  exercise means adding a config, with no code change.
- `rest` and `peak` must be at least 20° apart. That gap stops jitter from double counting.
- The same engine is pure JavaScript, so the API can re-run it over an uploaded landmark trace to
  check a client's reported reps.

Still to build: the camera/worker module in the web app, set and session recording, trace upload
with server-side checking, and the workouts, assignments and clients modules.
