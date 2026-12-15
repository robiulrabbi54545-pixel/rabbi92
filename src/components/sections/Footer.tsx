import { Lock } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { BrandMonogram, SocialLinks } from '../ui/SocialIcons';

interface FooterProps {
  onOpenAdmin: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Left: RR + ROBIUL ISLAM RABBI + Cyber Security Specialist */}
          <div className="flex items-center gap-3">
            <BrandMonogram className="h-9 w-9" />
            <div>
              <p className="font-display text-sm font-bold tracking-tight text-[#151515]">
                ROBIUL ISLAM RABBI
              </p>
              <p className="text-xs text-[#666666]">{PERSONAL_INFO.title}</p>
            </div>
          </div>

          {/* Center: Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#666666]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#E91E36]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Icons + Discreet Admin Access */}
          <div className="flex items-center gap-3">
            <SocialLinks variant="footer" />
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-[#F7F7F7] px-3 text-xs font-semibold text-[#444444] transition-colors hover:border-[#E91E36] hover:text-[#E91E36]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-neutral-100 pt-6 text-xs text-[#666666] sm:flex-row sm:items-center">
          <p>&copy; 2026 Robiul Islam Rabbi. All Rights Reserved.</p>
          <p>{PERSONAL_INFO.currentLocation}</p>
        </div>
      </div>
    </footer>
  );
}
