# Authentication architecture

Development-mode User Service uses an in-memory repository; registered accounts disappear on restart. The repository is forbidden unless NODE_ENV is `development` or `test` and DATA_MODE is `mock`. Oracle mode rejects user operations pending verified schema and explicitly approved persistence. User startup in mock mode requires a JWT secret of at least 32 characters, provided locally; no default secret is supplied. JWT_EXPIRES_SECONDS defaults to 900 and BCRYPT_ROUNDS to 12. Registration rejects password inputs exceeding bcrypt's 72-byte UTF-8 limit and requires at least 12 characters. Passwords are bcrypt-hashed, hashes are never returned, and public registration assigns only USER.

```mermaid
sequenceDiagram
 Client->>Gateway: POST auth/login (TLS required outside local development)
 Gateway->>User: TCP login request
 User->>User: bcrypt compare and sign short-lived JWT
 User-->>Gateway: token and safe user profile
 Gateway-->>Client: token and profile
 Client->>Gateway: GET auth/me with Bearer token
 Gateway->>Gateway: verify HS256 signature and expiration
 Gateway->>User: look up token subject
 User-->>Gateway: current safe profile and role
```

Gateway `AuthenticationGuard` checks JWT and fetches the current user; `AdminGuard` checks the server-side role. The admin access check is protected, but there is **no administrator provisioning or working admin account**. Frontend holds tokens in JavaScript memory and removes them on logout, reload or an observed 401. This reduces persistence but cannot prevent XSS. Logout is client-side only; no server-side token revocation, refresh tokens or password reset exists. Frontend profile editing and other admin pages remain demos, not persistent authorized APIs. Rate limits on registration/login are in-memory per gateway process (5 requests per minute per route/IP); they are not a distributed brute-force defense and proxy configuration must be reviewed. TCP is local and not encrypted/authenticated. This implementation is not production-ready.
