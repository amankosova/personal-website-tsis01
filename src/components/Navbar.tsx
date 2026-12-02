import { useEffect, useState } from 'react';
import { LANGS } from '@/content';
import { useLang } from '@/i18n';

const NAV_IDS = ['hero', 'education', 'subjects', 'hobbies', 'plans', 'contact'] as const;

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [active, setActive] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const mid = window.scrollY + window.innerHeight * 0.35;
      let current = 'hero';
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: { id: string; label: string }[] = [
    { id: 'hero', label: t.nav.hero },
    { id: 'education', label: t.nav.education },
    { id: 'subjects', label: t.nav.subjects },
    { id: 'hobbies', label: t.nav.hobbies },
    { id: 'plans', label: t.nav.plans },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/90 shadow-soft backdrop-blur-md'
          : 'bg-cream-100/80 backdrop-blur-sm'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#hero" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-lavender-400 to-blush-400 font-display text-sm font-semibold text-white">
            DA
          </span>
          <span className="hidden font-display text-lg font-semibold text-slate-800 sm:block">
            {t.hero.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                active === l.id
                  ? 'bg-lavender-100 text-lavender-800'
                  : 'text-slate-600 hover:bg-lavender-50 hover:text-lavender-800'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-0.5 rounded-full border border-lavender-200 bg-white/80 p-1"
            role="group"
            aria-label={t.langLabel}
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-wide transition-colors ${
                  lang === l.code
                    ? 'bg-gradient-to-r from-lavender-500 to-blush-500 text-white shadow-sm'
                    : 'text-slate-500 hover:text-lavender-700'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-lavender-200 bg-white/80 text-slate-600 lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-lavender-100 bg-white/95 px-5 pb-4 pt-2 backdrop-blur-md lg:hidden">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                active === l.id
                  ? 'bg-lavender-100 text-lavender-800'
                  : 'text-slate-600 hover:bg-lavender-50'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
