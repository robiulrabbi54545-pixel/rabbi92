import { Suspense, lazy, type MutableRefObject } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { PERSONAL_INFO, PORTRAIT_IMAGE_PATH } from '../../data/portfolioData';
import type { DeviceTier, LiveMotionState } from '../../hooks/useSceneCapability';
import { WebGLErrorBoundary } from '../three/WebGLErrorBoundary';
import { StaticCyberFallback } from '../three/StaticCyberFallback';
import { SocialLinks } from '../ui/SocialIcons';

const HeroCyberGlobe3D = lazy(() => import('../three/HeroCyberGlobe3D'));

interface HeroSectionProps {
  motionRef: MutableRefObject<LiveMotionState>;
  deviceTier: DeviceTier;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
}

export function HeroSection({
  motionRef,
  deviceTier,
  isSoftwareGl,
  reducedMotion,
  webglSupported,
}: HeroSectionProps) {
  const show3D = webglSupported && !reducedMotion;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAFAFA] to-[#F7F7F7] pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Typography, Bio, CTAs, Socials */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#666666] uppercase">
              HELLO, I&apos;M
            </p>

            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {PERSONAL_INFO.firstName}{' '}
              <span className="text-[#E91E36]">{PERSONAL_INFO.lastName}</span>
            </h1>

            <p className="mt-2.5 font-display text-xl font-semibold text-[#2A2A2A] sm:text-2xl">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#666666]">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E91E36] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E91E36]/25 transition-all hover:bg-[#D0172D] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-[#151515] transition-all hover:border-[#E91E36] hover:text-[#E91E36] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Hire Me</span>
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <SocialLinks variant="light" />
            </div>
          </motion.div>

          {/* RIGHT SIDE: Real Portrait over Red Geometric Shape + Subtle 3D Globe */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            {/* Subtle 3D Digital Globe Layer Behind Portrait Composition */}
            <div className="pointer-events-none absolute -inset-8 z-0 sm:-inset-12">
              {show3D ? (
                <WebGLErrorBoundary fallback={<StaticCyberFallback />}>
                  <Suspense fallback={<StaticCyberFallback />}>
                    <HeroCyberGlobe3D
                      motionRef={motionRef}
                      deviceTier={deviceTier}
                      isSoftwareGl={isSoftwareGl}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <StaticCyberFallback />
              )}
            </div>

            {/* Portrait + Red Geometric Backdrop Composition */}
            <div className="relative z-10 flex w-full max-w-[390px] items-end justify-center pt-4">
              {/* Bold Crimson Geometric Backdrop Shape matching reference */}
              <div
                aria-hidden="true"
                className="absolute right-4 bottom-0 h-[82%] w-[78%] rounded-[36px] bg-[#E91E36] shadow-[0_24px_60px_-20px_rgba(233,30,54,0.45)] -rotate-3"
              />

              {/* Subtle decorative script note echoing reference screenshot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 -right-2 hidden -rotate-12 text-right sm:block"
              >
                <p
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-2xl leading-tight text-[#151515]"
                >
                  Securing
                  <br />
                  Digital Worlds
                </p>
                <span className="mt-1 inline-block h-[2px] w-14 bg-[#E91E36]" />
              </div>

              {/* Actual Uploaded Portrait Photograph (Untouched appearance) */}
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-10 w-[86%] overflow-hidden rounded-[28px] border-4 border-white bg-[#0B0C0E] shadow-[0_24px_55px_-18px_rgba(16,19,26,0.35)]"
              >
                <img
                  src={PORTRAIT_IMAGE_PATH}
                  alt="Robiul Islam Rabbi — Cyber Security Specialist"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
              </motion.div>
            </div>

            {/* Discreet Scroll Indicator on Desktop Right */}
            <a
              href="#skills"
              aria-label="Scroll to skills section"
              className="absolute right-0 bottom-2 hidden flex-col items-center gap-1 text-[11px] font-medium text-[#666666] transition-colors hover:text-[#E91E36] xl:flex"
            >
              <span className="h-6 w-px bg-neutral-300" />
              <span>Scroll</span>
              <span>Down</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#E91E36]" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
