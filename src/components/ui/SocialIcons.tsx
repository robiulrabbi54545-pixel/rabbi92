import { PERSONAL_INFO } from '../../data/portfolioData';

export function BrandMonogram({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="10" fill="#151515" />
      <path
        d="M10 31V13H17.5C20.5 13 22.3 14.6 22.3 17.4C22.3 19.6 21 21 19 21.5L22.8 31H19L15.6 22H13.5V31H10ZM13.5 19.2H17.1C18.3 19.2 19 18.5 19 17.5C19 16.4 18.3 15.8 17.1 15.8H13.5V19.2Z"
        fill="#FFFFFF"
      />
      <path
        d="M25.5 31V13H32.5C35.2 13 36.8 14.6 36.8 17.2C36.8 19.4 35.5 20.8 33.7 21.3L37.2 31H33.5L30.3 21.8H28.8V31H25.5ZM28.8 19H32C33.1 19 33.7 18.4 33.7 17.4C33.7 16.4 33.1 15.8 32 15.8H28.8V19Z"
        fill="#E91E36"
      />
    </svg>
  );
}

export function SocialLinks({
  variant = 'light',
}: {
  variant?: 'light' | 'footer';
}) {
  const baseBtn =
    variant === 'light'
      ? 'inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#151515] shadow-xs transition-all hover:border-[#E91E36] hover:text-[#E91E36] hover:-translate-y-0.5'
      : 'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#444444] transition-colors hover:border-[#E91E36] hover:text-[#E91E36]';

  return (
    <div className="flex items-center gap-3">
      <a
        href={PERSONAL_INFO.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Robiul Islam Rabbi on LinkedIn"
        className={baseBtn}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.61 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.61 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.35 8.22 13.48 9.21 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>

      <a
        href={PERSONAL_INFO.socials.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Robiul Islam Rabbi on Facebook"
        className={baseBtn}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.6V13h2.7v8h3.2z" />
        </svg>
      </a>

      <a
        href={PERSONAL_INFO.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Robiul Islam Rabbi on Instagram"
        className={baseBtn}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>
    </div>
  );
}
