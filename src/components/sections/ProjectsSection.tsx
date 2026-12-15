import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  type FeaturedCredentialItem,
} from '../../data/portfolioData';
import { TiltCard3D } from '../ui/TiltCard3D';

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] =
    useState<FeaturedCredentialItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="bg-[#F7F7F7] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Header row matching reference screenshot */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E91E36] uppercase">
              My Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#151515] sm:text-4xl">
              Featured Projects &amp; Credentials
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] sm:text-base">
              Selected verified credentials and live internship work spanning Cybersecurity, Java Programming, and Generative AI.
            </p>
          </motion.div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E91E36] transition-colors hover:text-[#B91C1C] whitespace-nowrap shrink-0"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard3D
                disabled={reducedMotion}
                maxTilt={5}
                className="flex h-full flex-col overflow-hidden bg-white p-0"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview certificate for ${project.title}`}
                  className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 text-left focus:outline-none"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#E91E36]">
                      {project.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#151515]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-neutral-100 pt-3.5">
                    <p className="font-mono text-[11px] text-[#666666]">
                      {project.issuer} · {project.dateLabel}
                    </p>

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E91E36] transition-colors hover:text-[#151515] whitespace-nowrap shrink-0"
                      >
                        <span>View Certificate</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Credential & Certificate Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-heading"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#E91E36]">
                  {selectedProject.category} · {selectedProject.issuer} ·{' '}
                  {selectedProject.dateLabel}
                </p>
                <h3
                  id="project-detail-heading"
                  className="mt-1 font-display text-2xl font-bold text-[#151515]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close certificate details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-[#666666] transition-colors hover:border-[#E91E36] hover:text-[#E91E36] shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onContextMenu={(e) => e.preventDefault()}
              className="mt-5 select-none overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 p-2 sm:p-3"
            >
              <img
                src={selectedProject.certificateImage}
                alt={`${selectedProject.title} official certificate for Robiul Islam Rabbi`}
                referrerPolicy="no-referrer"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="pointer-events-none mx-auto max-h-[460px] w-full rounded-lg bg-white object-contain shadow-sm select-none"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#666666]">
              {selectedProject.overview}
            </p>

            <div className="mt-4 rounded-xl bg-[#F7F7F7] p-4">
              <p className="text-xs font-semibold text-[#151515]">
                Verified Credential Highlights
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-[#666666]">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
              <p className="font-mono text-xs text-[#666666]">
                ID: {selectedProject.credentialId}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.verifyUrl && (
                  <a
                    href={selectedProject.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold text-[#151515] transition-colors hover:border-[#E91E36] hover:text-[#E91E36] whitespace-nowrap shrink-0"
                  >
                    <span>Verify Online</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E91E36] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D0172D] whitespace-nowrap shrink-0"
                >
                  <span>Close Preview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


