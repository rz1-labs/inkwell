# 2. Reach the API through a Next.js rewrite

Status: accepted, December 2026

## Context

The web app and the API run as separate services. Sign-in will use cookies, so the way the browser reaches the API decides which cookie and CORS rules apply.

## Decision

The browser calls `/api/v1/*` on the web app's own origin, and a rewrite in `next.config.ts` forwards the request to `API_INTERNAL_URL`. That variable already includes `/api/v1`, because server components will use it as their base URL. The rewrite therefore matches `/api/v1/:path*` and appends only the rest of the path.

## Alternatives

- **The browser calls the API's origin, with CORS.** This needs an allowlist of origins and credentialed requests. If the two hosts share no parent domain, the auth cookies are also third-party, which browsers increasingly block.
- **A catch-all route handler that calls `fetch`.** It could change requests on the way through, but we would have to forward headers, cookies, bodies and redirects correctly ourselves.
- **A rewrite in `proxy.ts`.** This suits rewrites that depend on the request. Ours is always the same.

## Consequences

- Cookies are first-party, and the API needs no CORS configuration.
- `next build` stores the destination, so `API_INTERNAL_URL` must be set when building. Changing it means building again. A missing value fails the build.
- Every browser call to the API makes one extra network hop.
- The API sees the proxy's address, not the visitor's. Rate limits by IP will have to allow for that.
