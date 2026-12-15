# tokensmith-web

Front-end of [tokensmith](https://github.com/ijskoud/tokensmith): create and inspect the tokens Authentik issues for your applications. Built from [web-monorepo-template](https://github.com/ijskoud/web-monorepo-template) (release and deploy work as described there).

```
browser -> /api/gql (apps/web) -> apps/gql (Apollo Server) -> tokensmith API
```

The browser never sees the access token it signed in with: `/api/gql` adds it, and `apps/gql` passes it on to the API, which checks it. `apps/gql` must not be reachable from outside. Tokens you create are shown once and never stored.

After changing a `.graphql` file, run `pnpm -r run codegen`. `apps/gql` is not a Next.js app, so it has its own `Dockerfile`.

## Run it

1. In Authentik, on the tokensmith provider (see the API's README), add the redirect URI `http://localhost:3000/api/auth/callback/authentik`.
2. Start the API with `FRONTEND_CALLBACK_URL=http://localhost:3000/tokens/callback` (the default of its local profile).
3. Then:

```bash
npm install --global corepack
corepack enable
```

```bash
pnpm install
```

```bash
cp apps/web/.env.example apps/web/.env.local
```

```bash
cp apps/gql/.env.example apps/gql/.env.local
```

```bash
pnpm dev
```

The access token is not refreshed (no `offline_access`): the app warns you 5 and 1 minutes before it expires, with a button that signs you in again in a new window, and signs you out once it has.
