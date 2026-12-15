import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { BrandMonogram } from '../ui/SocialIcons';

interface NavbarProps {
  onOpenCvModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCvModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-[74px]">
        {/* Left: RR Logo + ROBIUL ISLAM RABBI + Cyber Security Specialist */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group"
        >
          <BrandMonogram className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-[#151515] sm:text-base whitespace-nowrap">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="block text-[11px] font-medium text-[#666666] whitespace-nowrap">
              {PERSONAL_INFO.title}
            </span>
          </div>
        </a>

        {/* Center: Clean Editorial Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#444444]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[#E91E36] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#E91E36] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Red Download CV Button + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCvModal}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E91E36] px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#E91E36]/25 transition-all hover:bg-[#D0172D] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span>Download CV</span>
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#151515] transition-colors hover:border-[#E91E36] hover:text-[#E91E36] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#151515] transition-colors hover:bg-[#F7F7F7] hover:text-[#E91E36]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCvModal();
              }}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#E91E36] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Download CV</span>
              <Download className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
