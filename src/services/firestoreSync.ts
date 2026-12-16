import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  NOTE_CATEGORIES,
  UserPrivacySettings,
  UserProgressData,
  WorkflowNoteCategory,
  WorkflowNoteDraft,
  WorkflowNoteRecord,
  WorkflowNoteStatus,
  createSafeNoteId,
  isValidFirestoreId,
  mergeUserProgress,
  sanitizePrivacySettings,
  sanitizeUserProgress,
  serializeProgressFingerprint,
  validateWorkflowNoteDraft,
} from '../utils/firestoreValidation';

function timestampToMs(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  return Date.now();
}

function parseNoteCategory(val: unknown): WorkflowNoteCategory {
  return typeof val === 'string' &&
    (NOTE_CATEGORIES as readonly string[]).includes(val)
    ? (val as WorkflowNoteCategory)
    : 'general';
}

function parseNoteStatus(val: unknown): WorkflowNoteStatus {
  return val === 'archived' ? 'archived' : 'active';
}

function buildProgressUpdatePayload(progress: UserProgressData) {
  return {
    completedSteps: progress.completedSteps,
    checkedPrepItems: progress.checkedPrepItems,
    checkedOrderItems: progress.checkedOrderItems,
    handoffChecks: progress.handoffChecks,
    homefirstChecks: progress.homefirstChecks,
    updatedAt: serverTimestamp(),
  };
}

function buildProgressCreatePayload(uid: string, progress: UserProgressData) {
  return {
    userId: uid,
    ...buildProgressUpdatePayload(progress),
    createdAt: serverTimestamp(),
  };
}

export async function fetchPrivacySettings(uid: string): Promise<UserPrivacySettings | null> {
  if (!isValidFirestoreId(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const docPath = `userPrivacySettings/${uid}`;
  const docRef = doc(db, 'userPrivacySettings', uid);

  try {
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    return sanitizePrivacySettings(snap.data() as Partial<UserPrivacySettings>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function savePrivacySettingsToCloud(
  uid: string,
  settings: UserPrivacySettings
): Promise<UserPrivacySettings> {
  if (!isValidFirestoreId(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const docPath = `userPrivacySettings/${uid}`;
  const docRef = doc(db, 'userPrivacySettings', uid);
  const clean = sanitizePrivacySettings(settings);

  let snap;
  try {
    snap = await getDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  if (!snap.exists()) {
    try {
      await setDoc(docRef, {
        userId: uid,
        cloudSyncEnabled: clean.cloudSyncEnabled,
        sharedDeviceMode: clean.sharedDeviceMode,
        strictPiiGuard: clean.strictPiiGuard,
        maskEmailInUi: clean.maskEmailInUi,
        autoLockMinutes: clean.autoLockMinutes,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
    return clean;
  }

  try {
    await updateDoc(docRef, {
      cloudSyncEnabled: clean.cloudSyncEnabled,
      sharedDeviceMode: clean.sharedDeviceMode,
      strictPiiGuard: clean.strictPiiGuard,
      maskEmailInUi: clean.maskEmailInUi,
      autoLockMinutes: clean.autoLockMinutes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }

  return clean;
}

export async function initializeAndMergeUserProgress(
  uid: string,
  localProgress: UserProgressData
): Promise<UserProgressData> {
  if (!isValidFirestoreId(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const docPath = `userProgress/${uid}`;
  const docRef = doc(db, 'userProgress', uid);
  const cleanLocal = sanitizeUserProgress(localProgress);

  let snap;
  try {
    snap = await getDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  if (!snap.exists()) {
    try {
      await setDoc(docRef, buildProgressCreatePayload(uid, cleanLocal));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
    return cleanLocal;
  }

  const remoteData = sanitizeUserProgress(snap.data() as Partial<UserProgressData>);
  const merged = mergeUserProgress(cleanLocal, remoteData);

  if (serializeProgressFingerprint(merged) !== serializeProgressFingerprint(remoteData)) {
    try {
      await updateDoc(docRef, buildProgressUpdatePayload(merged));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  }

  return merged;
}

export async function syncUserProgressToCloud(
  uid: string,
  progress: UserProgressData
): Promise<void> {
  if (!isValidFirestoreId(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const docPath = `userProgress/${uid}`;
  const docRef = doc(db, 'userProgress', uid);
  const clean = sanitizeUserProgress(progress);

  let snap;
  try {
    snap = await getDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  if (!snap.exists()) {
    try {
      await setDoc(docRef, buildProgressCreatePayload(uid, clean));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
    return;
  }

  try {
    await updateDoc(docRef, buildProgressUpdatePayload(clean));
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function clearCloudUserProgress(
  uid: string,
  includePrivacySettings = false
): Promise<void> {
  if (!isValidFirestoreId(uid)) return;

  const notesPath = `userProgress/${uid}/workflowNotes`;
  const progressPath = `userProgress/${uid}`;
  const settingsPath = `userPrivacySettings/${uid}`;
  const progressRef = doc(db, 'userProgress', uid);

  let parentSnap;
  try {
    parentSnap = await getDoc(progressRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, progressPath);
  }

  if (parentSnap.exists()) {
    try {
      for (let round = 0; round < 20; round += 1) {
        const q = query(
          collection(db, 'userProgress', uid, 'workflowNotes'),
          where('userId', '==', uid),
          limit(25)
        );
        const notesSnap = await getDocs(q);
        if (notesSnap.empty) break;
        const batch = writeBatch(db);
        notesSnap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
        if (notesSnap.docs.length < 25) break;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, notesPath);
    }

    try {
      await deleteDoc(progressRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, progressPath);
    }
  }

  if (includePrivacySettings) {
    const settingsRef = doc(db, 'userPrivacySettings', uid);
    try {
      const settingsSnap = await getDoc(settingsRef);
      if (settingsSnap.exists()) {
        await deleteDoc(settingsRef);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, settingsPath);
    }
  }
}

export async function fetchWorkflowNotes(uid: string): Promise<WorkflowNoteRecord[]> {
  if (!isValidFirestoreId(uid)) return [];
  const parentPath = `userProgress/${uid}`;
  const notesPath = `userProgress/${uid}/workflowNotes`;

  let parentSnap;
  try {
    parentSnap = await getDoc(doc(db, 'userProgress', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, parentPath);
  }

  // Master Gate in firestore.rules requires parent /userProgress/{uid} to exist before listing notes
  if (!parentSnap.exists()) {
    return [];
  }

  try {
    const q = query(
      collection(db, 'userProgress', uid, 'workflowNotes'),
      where('userId', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    const items: WorkflowNoteRecord[] = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        userId: String(data.userId ?? uid),
        title: String(data.title ?? ''),
        body: String(data.body ?? ''),
        category: parseNoteCategory(data.category),
        status: parseNoteStatus(data.status),
        createdAtMs: timestampToMs(data.createdAt),
        updatedAtMs: timestampToMs(data.updatedAt),
      };
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, notesPath);
  }
}

export async function createWorkflowNote(
  uid: string,
  draft: WorkflowNoteDraft,
  fallbackProgress: UserProgressData,
  strictPiiGuard = true
): Promise<WorkflowNoteRecord> {
  if (!isValidFirestoreId(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const validation = validateWorkflowNoteDraft(draft, strictPiiGuard);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  // Master Gate: ensure parent /userProgress/{uid} exists before creating subcollection note
  const parentRef = doc(db, 'userProgress', uid);
  const parentPath = `userProgress/${uid}`;
  let parentSnap;
  try {
    parentSnap = await getDoc(parentRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, parentPath);
  }

  if (!parentSnap.exists()) {
    const clean = sanitizeUserProgress(fallbackProgress);
    try {
      await setDoc(parentRef, buildProgressCreatePayload(uid, clean));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, parentPath);
    }
  }

  const noteId = createSafeNoteId();
  const notePath = `userProgress/${uid}/workflowNotes/${noteId}`;
  const noteRef = doc(db, 'userProgress', uid, 'workflowNotes', noteId);

  try {
    await setDoc(noteRef, {
      userId: uid,
      title: validation.value.title,
      body: validation.value.body,
      category: validation.value.category,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, notePath);
  }

  const now = Date.now();
  return {
    id: noteId,
    userId: uid,
    title: validation.value.title,
    body: validation.value.body,
    category: validation.value.category,
    status: 'active',
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export async function archiveWorkflowNote(uid: string, noteId: string): Promise<void> {
  if (!isValidFirestoreId(uid) || !isValidFirestoreId(noteId)) {
    throw new Error('Invalid document identifier.');
  }

  const notePath = `userProgress/${uid}/workflowNotes/${noteId}`;
  const noteRef = doc(db, 'userProgress', uid, 'workflowNotes', noteId);

  try {
    await updateDoc(noteRef, {
      status: 'archived',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, notePath);
  }
}

export async function deleteWorkflowNote(uid: string, noteId: string): Promise<void> {
  if (!isValidFirestoreId(uid) || !isValidFirestoreId(noteId)) {
    throw new Error('Invalid document identifier.');
  }

  const notePath = `userProgress/${uid}/workflowNotes/${noteId}`;
  const noteRef = doc(db, 'userProgress', uid, 'workflowNotes', noteId);

  try {
    await deleteDoc(noteRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, notePath);
  }
}
