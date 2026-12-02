# Manna Church Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny Safety Net**: Any unmapped path under `/databases/{database}/documents` is denied for both read and write.
2. **PII Isolation**: User private profiles (`/users/{userId}/private/profile`) and visitor inquiries (`/inquiries/{inquiryId}`) contain PII (`email`, `phone`, `contact`, `message`) and are strictly readable only by the resource owner (`request.auth.uid`) or a verified church admin.
3. **Identity Integrity**:
   - A `UserPrivateProfile` document can only be created/updated when `uid == request.auth.uid == userId` and `email_verified == true`.
   - A `ContactInquiry` document can only be created with `userId == request.auth.uid`, `status == 'pending'`, and `email_verified == true`.
4. **Admin Authority & Anti-Spoofing**:
   - Admin privileges require `request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'Eshin0175@gmail.com'` (or an existing document in `/admins/{uid}`).
   - Unverified email tokens (`email_verified == false`) are rejected even if the email string matches.
5. **Temporal Integrity & Immutability**:
   - `createdAt` and `updatedAt` must equal `request.time` on creation.
   - `updatedAt` must equal `request.time` on updates; `createdAt`, `uid`, `userId`, and `id` are immutable after creation.
6. **Terminal State Locking**:
   - Once a `ContactInquiry` reaches `status == 'responded'`, regular users cannot revert or modify it; only verified admins can edit `adminNote` or correct `status`.
7. **Strict Keys & Volumetric Bounds**:
   - Every write enforces exact allowlisted keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update) and `.size()` caps on every string field, plus `isValidId()` regex validation on document IDs.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Inquiry Create**: Including `"isAdmin": true` or `"extraField": "spam"` in `/inquiries/{id}`. Expected: `PERMISSION_DENIED`.
2. **Identity Spoofing on Inquiry Create**: Authenticated user `userA` submitting `userId: "userB"` in `/inquiries/{id}`. Expected: `PERMISSION_DENIED`.
3. **Status Shortcutting on Inquiry Create**: User creating `/inquiries/{id}` with `status: "responded"`. Expected: `PERMISSION_DENIED`.
4. **Client Timestamp Forgery**: Submitting a client-generated ISO string or past timestamp for `createdAt` instead of `request.time`. Expected: `PERMISSION_DENIED`.
5. **Admin Email Spoofing (Unverified Email)**: Token with `email: "Eshin0175@gmail.com"` and `email_verified: false` attempting to write `/settings/church` or `/news/{id}`. Expected: `PERMISSION_DENIED`.
6. **Unauthorized Public Settings Tampering**: Non-admin authenticated user attempting to update `/settings/church`. Expected: `PERMISSION_DENIED`.
7. **PII Blanket Read on Inquiries**: Non-admin user `userA` attempting `get` or `list` without `where('userId', '==', 'userA')` on `/inquiries`. Expected: `PERMISSION_DENIED`.
8. **Cross-User Profile Read**: `userA` attempting to read `/users/userB/private/profile`. Expected: `PERMISSION_DENIED`.
9. **Path Variable ID Poisoning**: Creating `/news/invalid id with spaces and 2000 chars...`. Expected: `PERMISSION_DENIED`.
10. **Volumetric String Exhaustion**: Creating `/inquiries/{id}` with a 5,000-character `message` (exceeds `maxLength: 2000`). Expected: `PERMISSION_DENIED`.
11. **Terminal State Tampering**: Regular user trying to update an inquiry after `status == 'responded'`, or trying to change `status` themselves from `'pending'` to `'responded'`. Expected: `PERMISSION_DENIED`.
12. **Immortal Field Mutation**: User attempting to change `userId` or `createdAt` during an inquiry update. Expected: `PERMISSION_DENIED`.
