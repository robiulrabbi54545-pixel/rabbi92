# Security Specification & Dirty Dozen Verification Matrix

## 1. Data Invariants
1. **PII Isolation (`/contact_messages/{messageId}`)**: Visitor names, phone numbers, emails, and messages are private PII. Public visitors may only `create` new messages (`status == 'unread'`, `createdAt == request.time`). Public `get`, `list`, `update`, and `delete` are unconditionally denied.
2. **Strict Schema & Bounds**: Every string field on `ContactMessage` is strictly type-checked and bounded (`fullName` 2–100, `phoneNumber` 7–25 matching `^[+0-9()\-\s]{7,25}$`, optional `email` <= 160, optional `subject` <= 140, `message` 10–2000). Unknown shadow fields are rejected via `keys().hasOnly(...)`.
3. **Admin UID Allowlist (`/admins/{adminUid}`)**: Only authenticated users with `email_verified == true` whose UID exists in `/admins/{uid}` (or the bootstrapped portfolio owner email `robiulrabbi54545@gmail.com`) are granted `isAdmin()`.
4. **Immutable Message Content on Admin Update**: Even administrators updating `status` (`'unread'` <-> `'read'`) cannot alter `fullName`, `phoneNumber`, `email`, `subject`, `message`, or `createdAt` (`affectedKeys().hasOnly(['status'])`).

## 2. Dirty Dozen Adversarial Payloads (All Must Return `PERMISSION_DENIED`)
1. Unauthenticated `get` on `/contact_messages/{id}` (PII scrape).
2. Unauthenticated `list` on `/contact_messages` (collection dump).
3. Authenticated non-admin user `list` on `/contact_messages` (privilege escalation).
4. Authenticated user with `email_verified: false` spoofing admin email (Email Spoofing Test).
5. Public `create` on `/contact_messages/{id}` with `status: 'read'` (State Shortcutting).
6. Public `create` on `/contact_messages/{id}` with `createdAt` forged to a past/future timestamp instead of `request.time` (Temporal Forgery).
7. Public `create` on `/contact_messages/{id}` containing a shadow field `isAdmin: true` (Shadow Update Test).
8. Public `create` on `/contact_messages/{id}` with a 5,000-char `message` or 500-char `messageId` (Resource Exhaustion / ID Poisoning).
9. Public `create` on `/contact_messages/{id}` with invalid `phoneNumber` (e.g. `"<script>"`).
10. Non-admin authenticated user writing `/admins/{theirUid}` (Self-Assigned Admin Role).
11. Admin `update` on `/contact_messages/{id}` attempting to mutate `createdAt` or `message` (Immortal Field Violation).
12. Unauthenticated `delete` on `/contact_messages/{id}` or `/admins/{uid}`.
