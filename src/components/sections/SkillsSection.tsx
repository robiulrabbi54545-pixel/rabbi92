import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bug,
  Code2,
  GlobeLock,
  Network,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { TECHNICAL_SKILLS, type SkillHighlightItem } from '../../data/portfolioData';
import { TiltCard3D } from '../ui/TiltCard3D';

interface SkillsSectionProps {
  reducedMotion: boolean;
}

function renderSkillIcon(iconKey: SkillHighlightItem['iconKey']) {
  const cls = 'h-5 w-5 text-[#E91E36]';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'network':
      return <Network className={cls} />;
    case 'bug':
      return <Bug className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'globe':
      return <GlobeLock className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-y border-neutral-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Header Column matching Reference Screenshot */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E91E36] uppercase">
              My Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#151515] sm:text-4xl">
              My Technical Skills
            </h2>
            <p className="mt-3 text-base font-medium text-[#444444]">
              Technologies and Areas I&apos;m Exploring
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              Focused on building strong security fundamentals across defensive systems, Linux operations, and web application architecture.
            </p>

            <a
              href="#portfolio"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E91E36] px-5 py-2 text-xs font-semibold text-[#E91E36] transition-all hover:bg-[#E91E36] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Right Skill Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {TECHNICAL_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard3D disabled={reducedMotion} maxTilt={6} className="h-full p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E91E36]/10">
                    {renderSkillIcon(skill.iconKey)}
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-[#151515]">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#666666]">
                    {skill.subtitle}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#666666]">
                    {skill.description}
                  </p>

                  {/* Subtle decorative progress-style accent bar (no invented percentages) */}
                  <div
                    aria-hidden="true"
                    className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100"
                  >
                    <div className="h-full w-3/4 rounded-full bg-[#E91E36]" />
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
