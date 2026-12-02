import { GraduationCap, Server, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Hero() {
  const { t } = useLang();
  const chipIcons = [Server, GraduationCap, Sparkles];

  return (
    <section id="hero" className="section-shell flex min-h-screen flex-col justify-center pb-16 pt-28">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-200 bg-blush-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blush-600">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.chips[1]}
            </span>
            <h1 className="mt-5 text-4xl font-semibold sm:text-5xl lg:text-6xl">
              {t.hero.name}
            </h1>
            <p className="mt-4 text-lg font-semibold text-lavender-700 sm:text-xl">
              {t.hero.role}
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-600">{t.hero.bio}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{t.hero.bio2}</p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {t.hero.chips.map((chip, i) => {
                const Icon = chipIcons[i] ?? Sparkles;
                return (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full border border-lavender-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-lavender-700 shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {chip}
                  </span>
                );
              })}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-lavender-500 to-blush-500 px-7 py-3 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              {t.hero.cta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mx-auto w-full max-w-xs">
            <div className="animate-float-soft rounded-[2.5rem] border border-lavender-100 bg-gradient-to-br from-lavender-100 via-white to-blush-100 p-8 shadow-soft">
              <div
                className="flex aspect-square items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-lavender-300 to-blush-300 shadow-soft"
                role="img"
                aria-label={t.hero.name}
              >
                <span className="font-display text-6xl font-semibold text-white sm:text-7xl">
                  {t.hero.initials}
                </span>
              </div>
              <p className="mt-6 text-center text-sm font-semibold text-lavender-700">
                {t.hero.role}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
