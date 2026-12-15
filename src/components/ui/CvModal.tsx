import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  PORTRAIT_IMAGE_PATH,
  TECHNICAL_SKILLS,
} from '../../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={PORTRAIT_IMAGE_PATH}
              alt={PERSONAL_INFO.fullName}
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-xl object-cover object-top border border-neutral-200"
            />
            <div>
              <h2
                id="cv-modal-title"
                className="font-display text-2xl font-bold text-[#151515]"
              >
                {PERSONAL_INFO.fullName}
              </h2>
              <p className="text-sm font-semibold text-[#E91E36]">
                {PERSONAL_INFO.title}
              </p>
              <p className="mt-0.5 text-xs text-[#666666]">
                {PERSONAL_INFO.currentLocation} · Age {PERSONAL_INFO.age}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-[#666666] hover:border-[#E91E36] hover:text-[#E91E36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-[#444444]">
          <div>
            <h3 className="font-display text-sm font-bold text-[#151515] uppercase tracking-wider">
              Profile Summary
            </h3>
            <p className="mt-1.5 leading-relaxed">{PERSONAL_INFO.heroIntro}</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#151515] uppercase tracking-wider">
              Education
            </h3>
            <div className="mt-2 space-y-2.5">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl border border-neutral-200 bg-[#F7F7F7] px-4 py-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-[#151515]">
                      {edu.institution}
                    </p>
                    <p className="text-xs font-medium text-[#E91E36]">
                      {edu.statusLabel}
                    </p>
                  </div>
                  <p className="text-xs text-[#666666]">
                    {edu.credential} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#151515] uppercase tracking-wider">
              Verified Certifications &amp; Internship
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[#444444]">
              {FEATURED_PROJECTS.map((item) => (
                <li key={item.id}>
                  <span className="font-semibold text-[#151515]">{item.title}</span> — {item.issuer} ({item.dateLabel})
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#151515] uppercase tracking-wider">
              Technical Areas
            </h3>
            <p className="mt-1.5 text-sm text-[#444444]">
              {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-neutral-200 pt-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#E91E36] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#D0172D]"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
