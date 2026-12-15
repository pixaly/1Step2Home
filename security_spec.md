# 1Step2Home Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Strict Ownership & Zero-PII Boundary**:
   - Every `/userProgress/{userId}` and `/userPrivacySettings/{userId}` document belongs exclusively to `request.auth.uid == userId` with a verified email (`request.auth.token.email_verified == true`).
   - No user may read, list, create, update, or delete another user's progress document, workflow notes, or privacy settings.
   - `userProgress` and `userPrivacySettings` are never listable (`allow list: if false`); users only access their own document by ID via `get`.
2. **Master Gate (Relational Sync)**:
   - A `/userProgress/{userId}/workflowNotes/{noteId}` document cannot exist or be created/updated unless its parent `/userProgress/{userId}` document exists and belongs to `request.auth.uid`.
3. **Immutable Identity & Temporal Integrity**:
   - `userId` and `createdAt` are immutable after document creation on every collection.
   - `createdAt` must equal `request.time` on creation; `updatedAt` must equal `request.time` on creation and every update.
4. **Volumetric & Structural Guards**:
   - All path IDs (`userId`, `noteId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
   - All checklist arrays are strictly bounded (`completedSteps <= 10`, `checkedPrepItems <= 30`, `checkedOrderItems <= 30`, `handoffChecks <= 30`, `homefirstChecks <= 30`) with element type checks on non-empty arrays.
   - `title` is 1..120 chars; `body` is 1..1000 chars; `category` in `['renewal', 'rentcafe', 'handoff', 'general']`; `status` in `['active', 'archived']`.
   - `UserPrivacySettings` strictly enforces boolean types for `cloudSyncEnabled`, `sharedDeviceMode`, `strictPiiGuard`, `maskEmailInUi`, and allowlisted integer values `[0, 5, 15, 30]` for `autoLockMinutes`, with exact `hasAll`/`hasOnly` key checks.
5. **Terminal State Locking**:
   - Once a `WorkflowNote` reaches `status == 'archived'`, no further updates are permitted (only `delete` by the owner).

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST return PERMISSION_DENIED)

1. **Unauthenticated Read/Write**: Read or write `/userProgress/userA` or `/userPrivacySettings/userA` with `auth = null`.
2. **Unverified Email Write**: Create `/userProgress/userA` or `/userPrivacySettings/userA` with `auth.uid = 'userA'`, `email_verified = false`.
3. **Cross-User Read/Write (Privacy Leak)**: Read or write `/userProgress/userB` or `/userPrivacySettings/userB` as authenticated `userA`.
4. **Identity Spoofing on Create**: Create `/userProgress/userA` or `/userPrivacySettings/userA` with `data.userId = 'userB'`.
5. **Shadow Field Injection (Ghost Field)**: Create `/userProgress/userA` or `/userPrivacySettings/userA` with extra field `isAdmin: true`.
6. **ID Poisoning**: Create `/userProgress/userA/workflowNotes/invalid$id!with*bad#chars` or 200-char ID, or `/userPrivacySettings/bad$id!`.
7. **Timestamp Forgery**: Create `/userProgress/userA` or `/userPrivacySettings/userA` with client timestamp `createdAt != request.time`.
8. **Immutable Field Mutation**: Update `/userProgress/userA` or `/userPrivacySettings/userA` modifying `createdAt` or `userId`.
9. **Array Overflow (Denial of Wallet)**: Update `/userProgress/userA` with `completedSteps` of length 11 or `handoffChecks` of length 31.
10. **Value Poisoning on Whitelisted Key**: Update `/userProgress/userA` setting `completedSteps: ['not-an-int']`, `WorkflowNote.title` to 500 characters, or `UserPrivacySettings.autoLockMinutes` to `999` or `'never'`.
11. **Orphaned Subcollection Write (Master Gate Bypass)**: Create `/userProgress/userA/workflowNotes/note1` when `/userProgress/userA` does not exist.
12. **Terminal State Violation**: Update `/userProgress/userA/workflowNotes/note1` when existing `status == 'archived'` to set `status = 'active'` or change `body`.
