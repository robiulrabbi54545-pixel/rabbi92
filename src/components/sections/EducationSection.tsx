import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, School } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/portfolioData';
import { TiltCard3D } from '../ui/TiltCard3D';

interface EducationSectionProps {
  reducedMotion: boolean;
}

export function EducationSection({ reducedMotion }: EducationSectionProps) {
  return (
    <section id="education" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E91E36] uppercase">
            Academic Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#151515] sm:text-4xl">
            Education &amp; Academic Background
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
            From foundational schooling in Khulna, Bangladesh to undergraduate engineering studies in Punjab, India.
          </p>
        </motion.div>

        {/* Clean Editorial Timeline */}
        <div className="relative mt-12 space-y-6 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 w-[2px] bg-gradient-to-b from-neutral-200 via-[#E91E36]/40 to-[#E91E36] sm:left-5"
          />

          {EDUCATION_TIMELINE.map((edu, index) => {
            const Icon =
              index === 0
                ? School
                : index === 1
                  ? BookOpen
                  : GraduationCap;

            return (
              <motion.div
                key={edu.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <div
                  className={`absolute top-6 -left-8 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border sm:-left-7 ${
                    edu.isHighlighted
                      ? 'border-[#E91E36] bg-[#E91E36] text-white shadow-md shadow-[#E91E36]/30'
                      : 'border-neutral-200 bg-white text-[#E91E36] shadow-sm'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <TiltCard3D
                  disabled={reducedMotion}
                  maxTilt={4}
                  className={`p-6 sm:p-7 ${
                    edu.isHighlighted
                      ? 'border-[#E91E36]/45 bg-gradient-to-br from-white to-[#FFF6F7]'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        edu.isHighlighted ? 'text-[#E91E36]' : 'text-[#666666]'
                      }`}
                    >
                      {edu.statusLabel}
                    </span>
                    <span className="text-xs font-medium text-[#666666]">
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#151515]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#333333]">
                    {edu.credential}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#666666]">
                    {edu.summary}
                  </p>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
