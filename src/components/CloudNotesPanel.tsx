import React, { useEffect, useState } from 'react';
import { Archive, Cloud, CloudOff, LogIn, Plus, Trash2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  archiveWorkflowNote,
  createWorkflowNote,
  deleteWorkflowNote,
  fetchWorkflowNotes,
} from '../services/firestoreSync';
import {
  NOTE_BODY_MAX,
  NOTE_CATEGORIES,
  NOTE_TITLE_MAX,
  UserProgressData,
  WorkflowNoteCategory,
  WorkflowNoteRecord,
} from '../utils/firestoreValidation';

interface CloudNotesPanelProps {
  authReady: boolean;
  user: User | null;
  progress: UserProgressData;
  cloudDataVersion?: number;
  strictPiiGuard?: boolean;
  onSignIn: () => Promise<void>;
  isSigningIn: boolean;
}

const CATEGORY_LABELS: Record<WorkflowNoteCategory, string> = {
  renewal: 'Renewal Reminder',
  rentcafe: 'RentCafé List',
  handoff: 'Deposit Readiness',
  general: 'General Note',
};

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function CloudNotesPanel({
  authReady,
  user,
  progress,
  cloudDataVersion = 0,
  strictPiiGuard = true,
  onSignIn,
  isSigningIn,
}: CloudNotesPanelProps) {
  const [notes, setNotes] = useState<WorkflowNoteRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [busyNoteId, setBusyNoteId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<WorkflowNoteCategory>('renewal');

  const uid = user?.emailVerified ? user.uid : null;

  useEffect(() => {
    if (!authReady || !uid) {
      setNotes([]);
      setErrorMessage(null);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setErrorMessage(null);

    fetchWorkflowNotes(uid)
      .then((loaded) => {
        if (!cancelled) {
          setNotes(loaded);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Unable to load saved notes.';
          setErrorMessage(
            msg.includes('Quota exceeded')
              ? 'Firestore daily free-tier quota reached. Quota resets at midnight Pacific.'
              : 'Unable to load cloud notes right now. Please try again.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, uid, cloudDataVersion]);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid) return;
    setErrorMessage(null);
    setIsSaving(true);

    try {
      const created = await createWorkflowNote(
        uid,
        { title, body, category },
        progress,
        strictPiiGuard
      );
      setNotes((prev) => [created, ...prev].slice(0, 25));
      setTitle('');
      setBody('');
      setCategory('renewal');
    } catch (err) {
      const raw = err instanceof Error ? err.message : 'Unable to save note.';
      if (raw.includes('Zero-PII') || raw.includes('Please enter') || raw.includes('characters')) {
        setErrorMessage(raw);
      } else if (raw.includes('Quota exceeded')) {
        setErrorMessage('Firestore daily free-tier quota reached. Quota resets at midnight Pacific.');
      } else {
        setErrorMessage('Could not save this note to Firestore. Please try again.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleArchive = async (noteId: string) => {
    if (!uid) return;
    setBusyNoteId(noteId);
    setErrorMessage(null);
    try {
      await archiveWorkflowNote(uid, noteId);
      setNotes((prev) =>
        prev.map((n) => (n.id === noteId ? { ...n, status: 'archived', updatedAtMs: Date.now() } : n))
      );
    } catch {
      setErrorMessage('Could not archive this note right now.');
    } finally {
      setBusyNoteId(null);
    }
  };

  const handleDelete = async (noteId: string) => {
    if (!uid) return;
    setBusyNoteId(noteId);
    setErrorMessage(null);
    try {
      await deleteWorkflowNote(uid, noteId);
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    } catch {
      setErrorMessage('Could not delete this note right now.');
    } finally {
      setBusyNoteId(null);
    }
  };

  return (
    <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
            {uid ? (
              <Cloud className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <CloudOff className="w-4 h-4 shrink-0 text-[#475569]" aria-hidden="true" />
            )}
            <span>Firestore Cloud Sync · Zero-PII Reminders</span>
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0F172A]">
            Saved Housing Pathway Notes
          </h2>
          <p className="text-xs text-[#475569] leading-relaxed">
            Save non-personal reminders—such as RentCafé 6-month renewal dates or PBV property
            lists—synced securely to your account. Never enter real names, SSNs, dates of birth, or
            passwords.
          </p>
        </div>

        {!uid && (
          <button
            type="button"
            disabled={!authReady || isSigningIn}
            onClick={() => void onSignIn()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google to Sync'}</span>
          </button>
        )}
      </div>

      {!uid ? (
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 text-sm text-[#334155] leading-relaxed">
          Sign in with Google to sync your 4-step pathway progress, appointment prep checkmarks,
          and Zero-PII housing reminders across devices. You can also continue using 1Step2Home
          offline with local device storage only.
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Add Note Form */}
          <form onSubmit={handleAddNote} className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="note-title" className="text-xs font-semibold text-[#0F172A]">
                  Reminder Title
                </label>
                <span className="text-[11px] text-[#64748B] tabular-nums">
                  {title.length}/{NOTE_TITLE_MAX}
                </span>
              </div>
              <input
                id="note-title"
                type="text"
                maxLength={NOTE_TITLE_MAX}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Renew RentCafé HCV interest in 6 months"
                className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="note-category" className="block text-xs font-semibold text-[#0F172A]">
                Category
              </label>
              <select
                id="note-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as WorkflowNoteCategory)}
                className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              >
                {NOTE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="note-body" className="text-xs font-semibold text-[#0F172A]">
                  Zero-PII Details
                </label>
                <span className="text-[11px] text-[#64748B] tabular-nums">
                  {body.length}/{NOTE_BODY_MAX}
                </span>
              </div>
              <textarea
                id="note-body"
                rows={3}
                maxLength={NOTE_BODY_MAX}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write next steps, call times, or PBV list notes without personal identifiers..."
                className="w-full px-3 py-2.5 text-base sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] resize-y"
                required
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#991B1B]"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] disabled:opacity-50 transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{isSaving ? 'Saving to Cloud...' : 'Save Zero-PII Note'}</span>
            </button>
          </form>

          {/* Notes List */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#475569]">
              <span className="font-semibold text-[#0F172A]">Your Synced Notes</span>
              <span className="tabular-nums">{notes.length} of 25 shown</span>
            </div>

            {isLoading ? (
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 text-sm text-[#475569]">
                Loading your synced notes...
              </div>
            ) : notes.length === 0 ? (
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 text-sm text-[#475569]">
                No cloud notes saved yet. Add a renewal reminder or checklist note on the left to
                sync it across your devices.
              </div>
            ) : (
              <ul className="space-y-3">
                {notes.map((note) => {
                  const isArchived = note.status === 'archived';
                  const isBusy = busyNoteId === note.id;
                  return (
                    <li
                      key={note.id}
                      className={`p-4 rounded-xl border transition-colors ${
                        isArchived
                          ? 'bg-[#F8FAFC] border-[#E2E8F0] opacity-75'
                          : 'bg-white border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#475569]">
                            <span className="font-medium text-[#0F766E]">
                              {CATEGORY_LABELS[note.category]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{isArchived ? 'Archived' : 'Active'}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{formatDate(note.createdAtMs)}</span>
                          </div>
                          <h3 className="text-sm font-semibold text-[#0F172A] break-words">
                            {note.title}
                          </h3>
                          <p className="text-sm text-[#334155] leading-relaxed break-words whitespace-pre-line">
                            {note.body}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!isArchived && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleArchive(note.id)}
                              aria-label={`Archive ${note.title}`}
                              title="Archive note"
                              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-40 transition-colors"
                            >
                              <Archive className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDelete(note.id)}
                            aria-label={`Delete ${note.title}`}
                            title="Delete note"
                            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEF2F2] disabled:opacity-40 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
