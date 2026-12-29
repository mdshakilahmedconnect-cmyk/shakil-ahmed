import {
  BadgeCheck,
  FilePenLine,
  Film,
  Mail,
  Palette,
  Sparkles,
  Table2,
  Video,
  Cpu,
} from 'lucide-react';

export function SkillIcon({ item }: { item: string }) {
  const key = item.toLowerCase();

  // Official Adobe-style brand tiles
  if (key.includes('premiere pro')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] border border-[#9999FF]/70 bg-[#00005B] font-display text-[11px] font-extrabold tracking-tight text-[#9999FF] shadow-sm"
      >
        Pr
      </span>
    );
  }
  if (key.includes('after effects')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] border border-[#9999FF]/70 bg-[#00005B] font-display text-[11px] font-extrabold tracking-tight text-[#9999FF] shadow-sm"
      >
        Ae
      </span>
    );
  }
  if (key.includes('photoshop')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] border border-[#31A8FF]/70 bg-[#001E36] font-display text-[11px] font-extrabold tracking-tight text-[#31A8FF] shadow-sm"
      >
        Ps
      </span>
    );
  }
  if (key.includes('illustrator')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] border border-[#FF9A00]/70 bg-[#330000] font-display text-[11px] font-extrabold tracking-tight text-[#FF9A00] shadow-sm"
      >
        Ai
      </span>
    );
  }

  // Microsoft Word brand badge
  if (key.includes('ms word')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] border border-[#60a5fa]/60 bg-[#185ABD] font-display text-[12px] font-extrabold text-white shadow-sm"
      >
        W
      </span>
    );
  }

  // Official Meta infinity logo
  if (key.includes('meta marketing')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[6px] border border-[#3b82f6]/40 bg-[#0b1f3b] shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]" fill="none">
          <path
            d="M4.2 14.8c0-3.1 2-5.6 4.1-5.6 1.6 0 2.7 1.2 3.7 2.8 1-1.6 2.1-2.8 3.7-2.8 2.1 0 4.1 2.5 4.1 5.6 0 1.9-1 3-2.3 3-1.4 0-2.5-1.1-3.8-3.2L12 11.9l-1.7 2.7c-1.3 2.1-2.4 3.2-3.8 3.2-1.3 0-2.3-1.1-2.3-3Z"
            stroke="#0081FB"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  // Core, AI, Branding, Email, Data entry icons
  let iconNode = <Sparkles className="h-[15px] w-[15px]" aria-hidden="true" />;
  let toneClass = 'border-cyan-200/35 bg-cyan-400/15 text-gold';

  if (key.includes('cinematography')) {
    iconNode = <Video className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-teal-300/40 bg-teal-400/15 text-[#5eead4]';
  } else if (key.includes('video editing')) {
    iconNode = <Film className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-sky-300/40 bg-sky-400/15 text-[#7dd3fc]';
  } else if (key.includes('motion graphics')) {
    iconNode = <Sparkles className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-violet-300/40 bg-violet-400/15 text-[#c4b5fd]';
  } else if (key.includes('script writing')) {
    iconNode = <FilePenLine className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-amber-300/40 bg-amber-400/15 text-[#fcd34d]';
  } else if (key.includes('graphic design')) {
    iconNode = <Palette className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-pink-300/40 bg-pink-400/15 text-[#f9a8d4]';
  } else if (key.includes('branding')) {
    iconNode = <BadgeCheck className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-emerald-300/40 bg-emerald-400/15 text-[#6ee7b7]';
  } else if (key.startsWith('ai')) {
    iconNode = <Cpu className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-purple-300/40 bg-purple-400/15 text-[#d8b4fe]';
  } else if (key.includes('email')) {
    iconNode = <Mail className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-rose-300/40 bg-rose-400/15 text-[#fda4af]';
  } else if (key.includes('data entry')) {
    iconNode = <Table2 className="h-[15px] w-[15px]" aria-hidden="true" />;
    toneClass = 'border-emerald-300/40 bg-emerald-400/15 text-[#6ee7b7]';
  }

  return (
    <span
      className={`inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[6px] border ${toneClass}`}
    >
      {iconNode}
    </span>
  );
}

export function MessengerGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.07.36-.09.54-.04.9.25 1.87.38 2.89.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm5.98 7.51-2.94 4.66c-.47.74-1.47.92-2.16.39l-2.34-1.76a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66c.47-.74 1.47-.92 2.16-.39l2.34 1.76a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
    </svg>
  );
}

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2.5 21.5l4.57-1.2a9.9 9.9 0 1 0 4.97-18.3Zm5.78 13.98c-.24.68-1.42 1.3-1.95 1.37-.5.08-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.17-1.56-1.17-2.98s.74-2.11 1-2.4c.26-.29.57-.36.76-.36h.55c.17 0 .41-.07.64.49.24.57.81 1.98.88 2.12.07.15.12.31.02.5-.1.2-.14.32-.28.49-.14.17-.3.38-.43.5-.14.15-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function ChatDotsGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 3.5c-4.97 0-9 3.52-9 7.86 0 2.02.87 3.86 2.3 5.25-.12 1.26-.56 2.48-1.16 3.51 1.72-.23 3.24-.88 4.44-1.69 1.07.31 2.22.49 3.42.49 4.97 0 9-3.52 9-7.86S16.97 3.5 12 3.5Z"
        fill="currentColor"
      />
      <circle cx="8.2" cy="11.35" r="1.25" fill="#06694c" />
      <circle cx="12" cy="11.35" r="1.25" fill="#06694c" />
      <circle cx="15.8" cy="11.35" r="1.25" fill="#06694c" />
    </svg>
  );
}
