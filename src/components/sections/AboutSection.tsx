import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, PORTRAIT_IMAGE_PATH } from '../../data/portfolioData';

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const details = [
    { label: 'Age', value: String(PERSONAL_INFO.age) },
    { label: 'Degree', value: PERSONAL_INFO.shortDegree },
    { label: 'University', value: PERSONAL_INFO.university },
    { label: 'Location', value: PERSONAL_INFO.currentLocation },
  ];

  return (
    <section id="about" className="bg-[#F7F7F7] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Real Portrait Composition with Red Geometric Accent & Floating Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[380px] pb-6">
              {/* Red angled geometric shape behind portrait */}
              <div
                aria-hidden="true"
                className="absolute top-6 right-2 bottom-10 left-12 rounded-[32px] bg-[#E91E36] rotate-6"
              />

              {/* Portrait image container */}
              <div className="relative z-10 overflow-hidden rounded-[28px] border-4 border-white bg-[#0B0C0E] shadow-[0_24px_50px_-18px_rgba(16,19,26,0.28)]">
                <img
                  src={PORTRAIT_IMAGE_PATH}
                  alt="Robiul Islam Rabbi"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
              </div>

              {/* Clean floating badge card echoing reference */}
              <div className="relative z-20 -mt-10 ml-4 inline-flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E91E36]/10 text-[#E91E36] shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#151515]">
                    {PERSONAL_INFO.shortDegree}
                  </p>
                  <p className="text-xs text-[#666666]">
                    {PERSONAL_INFO.university}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Bio, Personal Information & CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E91E36] uppercase">
              ABOUT ME
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#151515] sm:text-4xl">
              I&apos;m {PERSONAL_INFO.fullName}
            </h2>
            <p className="mt-1 font-display text-lg font-semibold text-[#444444]">
              {PERSONAL_INFO.title}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#666666] sm:text-base">
              {PERSONAL_INFO.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Personal Information Grid */}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-neutral-200 pt-6 sm:grid-cols-4">
              {details.map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-medium text-[#666666]">{item.label}</p>
                  <p className="mt-1 font-display text-sm font-bold text-[#151515] tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E91E36] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E91E36]/25 transition-all hover:bg-[#D0172D] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
