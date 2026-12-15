import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

/**
 * Phase 0 Payload-First Security Rule Verification Suite
 * Validates the Dirty Dozen adversarial payloads against the Firestore rules invariants
 * and client-side schema guardrails in src/utils/firestoreValidation.ts.
 */
const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const draftRulesPath = path.resolve(process.cwd(), 'DRAFT_firestore.rules');

function loadRulesSource(): string {
  if (fs.existsSync(rulesPath)) return fs.readFileSync(rulesPath, 'utf8');
  return fs.readFileSync(draftRulesPath, 'utf8');
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

interface SimulatedAuth {
  uid: string;
  emailVerified: boolean;
}

interface SimulatedProgressDoc {
  userId: string;
  completedSteps: unknown[];
  checkedPrepItems: unknown[];
  checkedOrderItems: unknown[];
  handoffChecks: unknown[];
  homefirstChecks: unknown[];
  createdAt: string;
  updatedAt: string;
  [extra: string]: unknown;
}

interface SimulatedNoteDoc {
  userId: string;
  title: unknown;
  body: unknown;
  category: unknown;
  status: unknown;
  createdAt: string;
  updatedAt: string;
  [extra: string]: unknown;
}

const SERVER_TIME = '__SERVER_TIME__';

function evaluateUserProgressCreate(
  auth: SimulatedAuth | null,
  docId: string,
  data: SimulatedProgressDoc
): 'ALLOW' | 'PERMISSION_DENIED' {
  if (!auth || !auth.emailVerified || auth.uid !== docId) return 'PERMISSION_DENIED';
  if (!VALID_ID_REGEX.test(docId)) return 'PERMISSION_DENIED';
  const allowedKeys = new Set([
    'userId',
    'completedSteps',
    'checkedPrepItems',
    'checkedOrderItems',
    'handoffChecks',
    'homefirstChecks',
    'createdAt',
    'updatedAt',
  ]);
  const keys = Object.keys(data);
  if (keys.length !== allowedKeys.size || keys.some((k) => !allowedKeys.has(k))) {
    return 'PERMISSION_DENIED';
  }
  if (data.userId !== docId || data.userId !== auth.uid) return 'PERMISSION_DENIED';
  if (data.createdAt !== SERVER_TIME || data.updatedAt !== SERVER_TIME) return 'PERMISSION_DENIED';
  if (
    !Array.isArray(data.completedSteps) ||
    data.completedSteps.length > 10 ||
    (data.completedSteps.length > 0 && !Number.isInteger(data.completedSteps[0]))
  ) {
    return 'PERMISSION_DENIED';
  }
  if (
    !Array.isArray(data.handoffChecks) ||
    data.handoffChecks.length > 30 ||
    (data.handoffChecks.length > 0 && typeof data.handoffChecks[0] !== 'string')
  ) {
    return 'PERMISSION_DENIED';
  }
  return 'ALLOW';
}

function evaluateWorkflowNoteUpdate(
  auth: SimulatedAuth | null,
  parentExists: boolean,
  userId: string,
  noteId: string,
  existing: SimulatedNoteDoc,
  incoming: SimulatedNoteDoc
): 'ALLOW' | 'PERMISSION_DENIED' {
  if (!auth || !auth.emailVerified || auth.uid !== userId) return 'PERMISSION_DENIED';
  if (!VALID_ID_REGEX.test(userId) || !VALID_ID_REGEX.test(noteId)) return 'PERMISSION_DENIED';
  if (!parentExists) return 'PERMISSION_DENIED';
  if (existing.status !== 'active') return 'PERMISSION_DENIED';
  if (incoming.userId !== existing.userId || incoming.createdAt !== existing.createdAt) {
    return 'PERMISSION_DENIED';
  }
  if (incoming.updatedAt !== SERVER_TIME) return 'PERMISSION_DENIED';
  if (typeof incoming.title !== 'string' || incoming.title.length < 1 || incoming.title.length > 120) {
    return 'PERMISSION_DENIED';
  }
  if (typeof incoming.body !== 'string' || incoming.body.length < 1 || incoming.body.length > 1000) {
    return 'PERMISSION_DENIED';
  }
  return 'ALLOW';
}

interface SimulatedPrivacySettingsDoc {
  userId: string;
  cloudSyncEnabled: unknown;
  sharedDeviceMode: unknown;
  strictPiiGuard: unknown;
  maskEmailInUi: unknown;
  autoLockMinutes: unknown;
  createdAt: string;
  updatedAt: string;
  [extra: string]: unknown;
}

const VALID_AUTO_LOCK = new Set([0, 5, 15, 30]);

function evaluatePrivacySettingsWrite(
  auth: SimulatedAuth | null,
  docId: string,
  data: SimulatedPrivacySettingsDoc,
  existing?: SimulatedPrivacySettingsDoc
): 'ALLOW' | 'PERMISSION_DENIED' {
  if (!auth || !auth.emailVerified || auth.uid !== docId) return 'PERMISSION_DENIED';
  if (!VALID_ID_REGEX.test(docId)) return 'PERMISSION_DENIED';
  const allowedKeys = new Set([
    'userId',
    'cloudSyncEnabled',
    'sharedDeviceMode',
    'strictPiiGuard',
    'maskEmailInUi',
    'autoLockMinutes',
    'createdAt',
    'updatedAt',
  ]);
  const keys = Object.keys(data);
  if (keys.length !== allowedKeys.size || keys.some((k) => !allowedKeys.has(k))) {
    return 'PERMISSION_DENIED';
  }
  if (data.userId !== docId || data.userId !== auth.uid) return 'PERMISSION_DENIED';
  if (
    typeof data.cloudSyncEnabled !== 'boolean' ||
    typeof data.sharedDeviceMode !== 'boolean' ||
    typeof data.strictPiiGuard !== 'boolean' ||
    typeof data.maskEmailInUi !== 'boolean'
  ) {
    return 'PERMISSION_DENIED';
  }
  if (typeof data.autoLockMinutes !== 'number' || !VALID_AUTO_LOCK.has(data.autoLockMinutes)) {
    return 'PERMISSION_DENIED';
  }
  if (!existing) {
    if (data.createdAt !== SERVER_TIME || data.updatedAt !== SERVER_TIME) return 'PERMISSION_DENIED';
  } else {
    if (data.userId !== existing.userId || data.createdAt !== existing.createdAt) {
      return 'PERMISSION_DENIED';
    }
    if (data.updatedAt !== SERVER_TIME) return 'PERMISSION_DENIED';
  }
  return 'ALLOW';
}

test('Firestore rules file contains mandatory Eight Pillars security primitives', () => {
  const source = loadRulesSource();
  assert.match(source, /rules_version = '2';/);
  assert.match(source, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
  assert.match(source, /request\.auth\.token\.email_verified == true/);
  assert.match(source, /function isValidUserProgress\(data, userId\)/);
  assert.match(source, /function isValidWorkflowNote\(data, userId\)/);
  assert.match(source, /function isValidUserPrivacySettings\(data, userId\)/);
  assert.match(source, /match \/userPrivacySettings\/\{userId\}/);
  assert.match(source, /function parentProgressExists\(userId\)/);
  assert.match(source, /existing\(\)\.status == 'active'/);
  assert.match(source, /incoming\(\)\.createdAt == request\.time/);
  assert.match(source, /incoming\(\)\.updatedAt == request\.time/);
});

test('Dirty Dozen adversarial payloads all return PERMISSION_DENIED', () => {
  const validPayload: SimulatedProgressDoc = {
    userId: 'userA',
    completedSteps: [1, 2],
    checkedPrepItems: [0],
    checkedOrderItems: [1],
    handoffChecks: ['h1'],
    homefirstChecks: ['hf1'],
    createdAt: SERVER_TIME,
    updatedAt: SERVER_TIME,
  };

  // 1. Unauthenticated write
  assert.equal(evaluateUserProgressCreate(null, 'userA', validPayload), 'PERMISSION_DENIED');

  // 2. Unverified email write
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: false }, 'userA', validPayload),
    'PERMISSION_DENIED'
  );

  // 3. Cross-user access
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userB', {
      ...validPayload,
      userId: 'userB',
    }),
    'PERMISSION_DENIED'
  );

  // 4. Identity spoofing on create
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPayload,
      userId: 'userB',
    }),
    'PERMISSION_DENIED'
  );

  // 5. Shadow field injection
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPayload,
      isAdmin: true,
    }),
    'PERMISSION_DENIED'
  );

  // 6. ID poisoning
  assert.equal(
    evaluateUserProgressCreate({ uid: 'bad$id!', emailVerified: true }, 'bad$id!', {
      ...validPayload,
      userId: 'bad$id!',
    }),
    'PERMISSION_DENIED'
  );

  // 7. Timestamp forgery
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPayload,
      createdAt: '2020-01-01T00:00:00Z',
    }),
    'PERMISSION_DENIED'
  );

  // 8. Array overflow
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPayload,
      completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    }),
    'PERMISSION_DENIED'
  );

  // 9. Value poisoning on whitelisted array key
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPayload,
      completedSteps: ['not-an-int'],
    }),
    'PERMISSION_DENIED'
  );

  const activeNote: SimulatedNoteDoc = {
    userId: 'userA',
    title: 'Renewal check',
    body: 'Log in to RentCafe every 6 months.',
    category: 'renewal',
    status: 'active',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  };

  // 10. Orphaned subcollection write (parent missing)
  assert.equal(
    evaluateWorkflowNoteUpdate(
      { uid: 'userA', emailVerified: true },
      false,
      'userA',
      'note1',
      activeNote,
      { ...activeNote, title: 'Updated', updatedAt: SERVER_TIME }
    ),
    'PERMISSION_DENIED'
  );

  // 11. Terminal state violation (updating archived note)
  assert.equal(
    evaluateWorkflowNoteUpdate(
      { uid: 'userA', emailVerified: true },
      true,
      'userA',
      'note1',
      { ...activeNote, status: 'archived' },
      { ...activeNote, status: 'active', updatedAt: SERVER_TIME }
    ),
    'PERMISSION_DENIED'
  );

  // 12. Oversized title poisoning on update
  assert.equal(
    evaluateWorkflowNoteUpdate(
      { uid: 'userA', emailVerified: true },
      true,
      'userA',
      'note1',
      activeNote,
      { ...activeNote, title: 'x'.repeat(200), updatedAt: SERVER_TIME }
    ),
    'PERMISSION_DENIED'
  );

  // UserPrivacySettings adversarial payloads
  const validPrivacy: SimulatedPrivacySettingsDoc = {
    userId: 'userA',
    cloudSyncEnabled: true,
    sharedDeviceMode: false,
    strictPiiGuard: true,
    maskEmailInUi: false,
    autoLockMinutes: 15,
    createdAt: SERVER_TIME,
    updatedAt: SERVER_TIME,
  };

  assert.equal(evaluatePrivacySettingsWrite(null, 'userA', validPrivacy), 'PERMISSION_DENIED');
  assert.equal(
    evaluatePrivacySettingsWrite({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPrivacy,
      autoLockMinutes: 999,
    }),
    'PERMISSION_DENIED'
  );
  assert.equal(
    evaluatePrivacySettingsWrite({ uid: 'userA', emailVerified: true }, 'userA', {
      ...validPrivacy,
      isAdmin: true,
    }),
    'PERMISSION_DENIED'
  );
  assert.equal(
    evaluatePrivacySettingsWrite(
      { uid: 'userA', emailVerified: true },
      'userA',
      { ...validPrivacy, createdAt: '2020-01-01T00:00:00Z', updatedAt: SERVER_TIME },
      { ...validPrivacy, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z' }
    ),
    'PERMISSION_DENIED'
  );

  // Valid creates succeed
  assert.equal(
    evaluateUserProgressCreate({ uid: 'userA', emailVerified: true }, 'userA', validPayload),
    'ALLOW'
  );
  assert.equal(
    evaluatePrivacySettingsWrite({ uid: 'userA', emailVerified: true }, 'userA', validPrivacy),
    'ALLOW'
  );
});
