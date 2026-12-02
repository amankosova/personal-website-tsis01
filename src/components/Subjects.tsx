import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Subjects() {
  const { t } = useLang();
  const accents = [
    'from-lavender-400 to-lavender-600',
    'from-blush-400 to-blush-600',
    'from-lavender-500 to-blush-500',
  ];

  return (
    <section id="subjects" className="bg-lavender-50/60 py-20 sm:py-24">
      <div className="section-shell">
        <Reveal>
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">{t.subjects.title}</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blush-400 to-lavender-400" />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.subjects.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="group h-full rounded-3xl border border-lavender-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accents[i]} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}
                >
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
