import { Server, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Plans() {
  const { t } = useLang();

  return (
    <section id="plans" className="bg-gradient-to-b from-blush-50/70 to-cream-100 py-20 sm:py-24">
      <div className="section-shell">
        <Reveal>
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">{t.plans.title}</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blush-400 to-lavender-400" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { icon: Server, title: t.plans.workTitle, desc: t.plans.workDesc },
            { icon: GraduationCap, title: t.plans.teachTitle, desc: t.plans.teachDesc },
          ].map((plan, i) => (
            <Reveal key={plan.title} delay={i * 140}>
              <article className="flex h-full items-start gap-5 rounded-3xl border border-lavender-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-100 to-blush-100 text-lavender-700">
                  <plan.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{plan.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{plan.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
