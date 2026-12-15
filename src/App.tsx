import { useEffect, useState } from 'react';
import { useLiveMotionRef, useSceneCapability } from './hooks/useSceneCapability';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { CvModal } from './components/ui/CvModal';
import { AdminDashboardModal } from './components/admin/AdminDashboardModal';

export default function App() {
  const capability = useSceneCapability();
  const motionRef = useLiveMotionRef();

  const [cvOpen, setCvOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === '#admin';
  });

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#151515]">
      <Navbar onOpenCvModal={() => setCvOpen(true)} />

      <main>
        <HeroSection
          motionRef={motionRef}
          deviceTier={capability.deviceTier}
          isSoftwareGl={capability.isSoftwareGl}
          reducedMotion={capability.reducedMotion}
          webglSupported={capability.webglSupported}
        />

        <SkillsSection reducedMotion={capability.reducedMotion} />

        <AboutSection reducedMotion={capability.reducedMotion} />

        <EducationSection reducedMotion={capability.reducedMotion} />

        <ProjectsSection reducedMotion={capability.reducedMotion} />

        <ContactSection reducedMotion={capability.reducedMotion} />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />

      <AdminDashboardModal
        open={adminOpen}
        onClose={() => {
          setAdminOpen(false);
          if (window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
      />
    </div>
  );
}
