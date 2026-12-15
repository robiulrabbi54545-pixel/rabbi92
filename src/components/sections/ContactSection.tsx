import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Lock, Send } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../firebase';

interface ContactSectionProps {
  reducedMotion: boolean;
}

interface ContactFormValues {
  email: string;
  fullName: string;
  phoneNumber: string;
  subject: string;
  message: string;
  honeypot: string;
}

const INITIAL_VALUES: ContactFormValues = {
  email: '',
  fullName: '',
  phoneNumber: '',
  subject: '',
  message: '',
  honeypot: '',
};

const PHONE_REGEX = /^[+0-9()\-\s]{7,25}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 30_000;

export function ContactSection({ reducedMotion }: ContactSectionProps) {
  const emailInputRef = useRef<HTMLInputElement>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmittedAtRef = useRef<number>(0);

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const scrollToForm = () => {
    emailInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => emailInputRef.current?.focus(), 350);
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    const email = values.email.trim();
    const name = values.fullName.trim();
    const phone = values.phoneNumber.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (!EMAIL_REGEX.test(email) || email.length < 5 || email.length > 160) {
      errors.email = 'Please enter a valid email address (5–160 characters).';
    }
    if (name.length > 100) {
      errors.fullName = 'Name cannot exceed 100 characters.';
    }
    if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
      errors.phoneNumber =
        'If provided, enter a valid phone number (7–25 characters, digits, +, -, or spaces).';
    }
    if (subject.length > 140) {
      errors.subject = 'Subject cannot exceed 140 characters.';
    }
    if (message.length < 10 || message.length > 2000) {
      errors.message = 'Message must be between 10 and 2000 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmittedSuccess(false);

    // Basic spam protection: honeypot & rapid-bot checks
    if (values.honeypot.trim().length > 0) {
      setSubmitError('Submission blocked by spam verification.');
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < 1500) {
      setSubmitError('Please review your message before submitting.');
      return;
    }

    if (now - lastSubmittedAtRef.current < COOLDOWN_MS) {
      const waitSec = Math.ceil(
        (COOLDOWN_MS - (now - lastSubmittedAtRef.current)) / 1000
      );
      setSubmitError(
        `Please wait ${waitSec} seconds before sending another message.`
      );
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

    const payload: Record<string, unknown> = {
      email: values.email.trim(),
      message: values.message.trim(),
      status: 'unread',
      createdAt: serverTimestamp(),
    };

    const trimmedName = values.fullName.trim();
    const trimmedPhone = values.phoneNumber.trim();
    const trimmedSubject = values.subject.trim();
    if (trimmedName.length > 0) {
      payload.fullName = trimmedName;
    }
    if (trimmedPhone.length > 0) {
      payload.phoneNumber = trimmedPhone;
    }
    if (trimmedSubject.length > 0) {
      payload.subject = trimmedSubject;
    }

    try {
      await setDoc(doc(db, 'contact_messages', messageId), payload);
      lastSubmittedAtRef.current = Date.now();
      setValues(INITIAL_VALUES);
      setFieldErrors({});
      setSubmittedSuccess(true);
    } catch (err) {
      setSubmitError(
        'Could not deliver your message right now. Please verify your connection and try again.'
      );
      try {
        handleFirestoreError(err, OperationType.CREATE, 'contact_messages');
      } catch {
        // Error already logged cleanly via handleFirestoreError
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Full-Width Dark Contact Banner Inspired by Reference Screenshot */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#10131A] px-7 py-10 text-white shadow-xl sm:px-12 sm:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-10 h-52 w-52 rounded-[42px] bg-[#E91E36]/80 rotate-12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-14 h-56 w-56 rounded-[46px] bg-[#E91E36]/75 -rotate-12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-24 -bottom-10 h-28 w-28 rounded-3xl bg-[#B91C1C]/50 rotate-45"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B7D] uppercase">
                Let&apos;s Talk
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Got a Project in Mind?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                I&apos;m always open to new opportunities, collaborations, and meaningful conversations. Let&apos;s create something amazing together.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E91E36] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E91E36]/30 transition-all hover:bg-[#D0172D] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Contact Form Card Below Banner */}
        <div className="mt-10 rounded-3xl border border-neutral-200 bg-[#F7F7F7] p-6 sm:p-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#151515]">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-sm text-[#666666]">
                  No account, login, or password required — just share your email ID and message.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666]">
                <Lock className="h-3.5 w-3.5 text-[#E91E36]" />
                <span>Private &amp; Protected</span>
              </div>
            </div>

            {submittedSuccess && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-semibold">
                    Message received successfully
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    Thank you for reaching out. Robiul Islam Rabbi will reply to your email soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#151515]"
                  >
                    Your Email ID *
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={values.email}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-[#151515] placeholder:text-neutral-400 transition-colors focus:border-[#E91E36] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#E91E36]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-semibold text-[#151515]"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    maxLength={100}
                    value={values.fullName}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder="Optional"
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-[#151515] placeholder:text-neutral-400 transition-colors focus:border-[#E91E36] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#E91E36]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#151515]"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={25}
                    value={values.phoneNumber}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        phoneNumber: e.target.value,
                      }))
                    }
                    placeholder="Optional"
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-[#151515] placeholder:text-neutral-400 transition-colors focus:border-[#E91E36] focus:outline-none"
                  />
                  {fieldErrors.phoneNumber && (
                    <p className="mt-1.5 text-xs font-medium text-[#E91E36]">
                      {fieldErrors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#151515]"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={140}
                    value={values.subject}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Collaboration, Internship, or Inquiry"
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-[#151515] placeholder:text-neutral-400 transition-colors focus:border-[#E91E36] focus:outline-none"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-[#E91E36]">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#151515]"
                  >
                    Message *
                  </label>
                  <span className="text-[11px] text-[#666666] tabular-nums">
                    {values.message.length} / 2000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={values.message}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Write your message here (minimum 10 characters)..."
                  className="mt-2 w-full resize-y rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-[#151515] placeholder:text-neutral-400 transition-colors focus:border-[#E91E36] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#E91E36]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p role="alert" className="text-xs font-semibold text-[#E91E36]">
                  {submitError}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E91E36] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#E91E36]/25 transition-all hover:bg-[#D0172D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
