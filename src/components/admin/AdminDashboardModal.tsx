import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  Check,
  CheckCircle2,
  LogIn,
  LogOut,
  Mail,
  MailOpen,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../../firebase';

interface AdminDashboardModalProps {
  open: boolean;
  onClose: () => void;
}

interface ContactMessageRecord {
  id: string;
  email: string;
  fullName?: string;
  phoneNumber?: string;
  subject?: string;
  message: string;
  status: 'unread' | 'read';
  createdAt?: Timestamp | null;
}

function formatTimestamp(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Pending timestamp';
  return ts.toDate().toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminDashboardModal({
  open,
  onClose,
}: AdminDashboardModalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [inUidAllowlist, setInUidAllowlist] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [registeringUid, setRegisteringUid] = useState(false);

  // Auth readiness & admin authorization check
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setIsAuthorizedAdmin(false);
      setInUidAllowlist(false);
      setAuthError(null);

      if (!nextUser) {
        setAuthReady(true);
        return;
      }

      if (!nextUser.emailVerified) {
        setAuthError('Please verify your Google account email to continue.');
        setAuthReady(true);
        return;
      }

      try {
        const allowDoc = await getDoc(doc(db, 'admins', nextUser.uid));
        const hasUidDoc = allowDoc.exists();
        setInUidAllowlist(hasUidDoc);
        const isOwner = nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;
        setIsAuthorizedAdmin(hasUidDoc || isOwner);
      } catch {
        const isOwner = nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;
        setIsAuthorizedAdmin(isOwner);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Subscribe to contact_messages ONLY when modal is open AND user is authorized admin
  useEffect(() => {
    if (!open || !authReady || !user || !isAuthorizedAdmin) {
      setMessages([]);
      return;
    }

    setLoadingMessages(true);
    const messagesQuery = query(
      collection(db, 'contact_messages'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsub = onSnapshot(
      messagesQuery,
      (snap) => {
        const list: ContactMessageRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            email: String(data.email || ''),
            fullName: data.fullName ? String(data.fullName) : undefined,
            phoneNumber: data.phoneNumber ? String(data.phoneNumber) : undefined,
            subject: data.subject ? String(data.subject) : undefined,
            message: String(data.message || ''),
            status: data.status === 'read' ? 'read' : 'unread',
            createdAt: data.createdAt ?? null,
          };
        });
        setMessages(list);
        setLoadingMessages(false);
      },
      (err) => {
        setLoadingMessages(false);
        setAuthError('Unable to load messages due to Firestore permissions.');
        try {
          handleFirestoreError(err, OperationType.LIST, 'contact_messages');
        } catch {
          // logged via handleFirestoreError
        }
      }
    );

    return () => unsub();
  }, [open, authReady, user, isAuthorizedAdmin]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google Sign-In failed.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setMessages([]);
    setConfirmDeleteId(null);
  };

  const handleRegisterUidInAllowlist = async () => {
    if (!user || !user.email) return;
    setRegisteringUid(true);
    try {
      await setDoc(doc(db, 'admins', user.uid), {
        uid: user.uid,
        email: user.email,
        addedAt: serverTimestamp(),
      });
      setInUidAllowlist(true);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `admins/${user.uid}`);
      } catch {
        setAuthError('Could not register UID in admin allowlist.');
      }
    } finally {
      setRegisteringUid(false);
    }
  };

  const toggleReadStatus = async (msg: ContactMessageRecord) => {
    setActionBusyId(msg.id);
    const nextStatus = msg.status === 'unread' ? 'read' : 'unread';
    try {
      await updateDoc(doc(db, 'contact_messages', msg.id), {
        status: nextStatus,
      });
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          OperationType.UPDATE,
          `contact_messages/${msg.id}`
        );
      } catch {
        setAuthError('Permission denied while updating message status.');
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusyId(id);
    try {
      await deleteDoc(doc(db, 'contact_messages', id));
      setConfirmDeleteId(null);
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          OperationType.DELETE,
          `contact_messages/${id}`
        );
      } catch {
        setAuthError('Permission denied while deleting message.');
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const filteredMessages =
    filter === 'all'
      ? messages
      : messages.filter((m) => m.status === filter);

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 bg-[#10131A] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E91E36] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="admin-dashboard-title"
                className="font-display text-lg font-bold"
              >
                Admin Inbox &amp; Message Console
              </h2>
              <p className="text-xs text-neutral-300">
                Protected by Firebase Authentication &amp; Firestore UID Allowlist
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin dashboard"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:border-[#E91E36] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!authReady ? (
            <div className="py-16 text-center text-sm text-[#666666]">
              Verifying authentication session...
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-md py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E91E36]/10 text-[#E91E36]">
                <LogIn className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#151515]">
                Administrator Sign-In Required
              </h3>
              <p className="mt-2 text-sm text-[#666666]">
                Sign in with your authorized Google account to view visitor messages, email addresses, and triage statuses.
              </p>

              {authError && (
                <p className="mt-4 text-xs font-semibold text-[#E91E36]">
                  {authError}
                </p>
              )}

              <button
                type="button"
                onClick={handleSignIn}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E91E36] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#E91E36]/25 transition-colors hover:bg-[#D0172D]"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="mx-auto max-w-lg py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#E91E36]">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#151515]">
                Access Denied
              </h3>
              <p className="mt-2 text-sm text-[#666666]">
                Signed in as <span className="font-semibold text-[#151515]">{user.email}</span>, which is not in the administrator UID allowlist.
              </p>
              <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F7F7] p-3 text-left">
                <p className="text-[11px] font-semibold text-[#666666]">
                  Authenticated UID
                </p>
                <p className="mt-1 break-all font-mono text-xs text-[#151515]">
                  {user.uid}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#151515] hover:border-[#E91E36] hover:text-[#E91E36]"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Session Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-4">
                <div>
                  <p className="text-xs font-semibold text-[#151515]">
                    Signed in: {user.email}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#666666]">
                    UID: {user.uid}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {!inUidAllowlist ? (
                    <button
                      type="button"
                      disabled={registeringUid}
                      onClick={handleRegisterUidInAllowlist}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#151515] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E91E36]"
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>
                        {registeringUid
                          ? 'Registering UID...'
                          : 'Save UID to Allowlist'}
                      </span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>UID Allowlisted</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-[#151515] transition-colors hover:border-[#E91E36] hover:text-[#E91E36]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {authError && (
                <p className="text-xs font-semibold text-[#E91E36]">
                  {authError}
                </p>
              )}

              {/* Filter Tabs & Counts */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-[#F7F7F7] p-1">
                  {(['all', 'unread', 'read'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        filter === tab
                          ? 'bg-white text-[#151515] shadow-xs'
                          : 'text-[#666666] hover:text-[#151515]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <p className="text-xs font-medium text-[#666666] tabular-nums">
                  {messages.length} total · {unreadCount} unread
                </p>
              </div>

              {/* Messages List */}
              {loadingMessages ? (
                <div className="py-12 text-center text-sm text-[#666666]">
                  Loading submitted messages...
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300 py-12 text-center text-sm text-[#666666]">
                  No messages in this view yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-2xl border p-5 transition-colors ${
                        msg.status === 'unread'
                          ? 'border-[#E91E36]/35 bg-[#FFF9FA]'
                          : 'border-neutral-200 bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="font-display text-base font-bold text-[#151515]">
                              {msg.fullName || msg.email || 'Visitor Inquiry'}
                            </h4>
                            <span
                              className={`text-xs font-semibold ${
                                msg.status === 'unread'
                                  ? 'text-[#E91E36]'
                                  : 'text-[#666666]'
                              }`}
                            >
                              · {msg.status === 'unread' ? 'Unread' : 'Read'}
                            </span>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666666]">
                            {msg.email && (
                              <span className="inline-flex items-center gap-1">
                                <Mail className="h-3.5 w-3.5 text-[#E91E36]" />
                                {msg.email}
                              </span>
                            )}
                            {msg.phoneNumber && (
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Phone className="h-3.5 w-3.5 text-[#E91E36]" />
                                {msg.phoneNumber}
                              </span>
                            )}
                            <span className="tabular-nums">
                              {formatTimestamp(msg.createdAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={actionBusyId === msg.id}
                            onClick={() => toggleReadStatus(msg)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#151515] transition-colors hover:border-[#E91E36] hover:text-[#E91E36]"
                          >
                            {msg.status === 'unread' ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Mark Read</span>
                              </>
                            ) : (
                              <>
                                <MailOpen className="h-3.5 w-3.5" />
                                <span>Mark Unread</span>
                              </>
                            )}
                          </button>

                          {confirmDeleteId === msg.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={actionBusyId === msg.id}
                                onClick={() => handleDelete(msg.id)}
                                className="rounded-lg bg-[#E91E36] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs text-[#666666]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(msg.id)}
                              aria-label={`Delete message from ${msg.fullName || msg.email}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#666666] transition-colors hover:border-[#E91E36] hover:text-[#E91E36]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {msg.subject && (
                        <p className="mt-3 text-xs font-semibold text-[#151515]">
                          Subject: {msg.subject}
                        </p>
                      )}

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#333333]">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
