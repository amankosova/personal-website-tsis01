import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Hobbies() {
  const { t } = useLang();
  const accents = [
    'from-blush-300 to-blush-500',
    'from-lavender-300 to-lavender-500',
    'from-blush-400 to-lavender-400',
  ];

  return (
    <section id="hobbies" className="section-shell py-20 sm:py-24">
      <Reveal>
        <h2 className="text-center text-3xl font-semibold sm:text-4xl">{t.hobbies.title}</h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-lavender-400 to-blush-400" />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.hobbies.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 120}>
            <article className="group h-full rounded-3xl border border-blush-100 bg-gradient-to-b from-white to-blush-50/60 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${accents[i]} text-white shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
              >
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
