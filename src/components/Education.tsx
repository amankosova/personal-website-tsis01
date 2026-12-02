import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Education() {
  const { t } = useLang();

  return (
    <section id="education" className="section-shell py-20 sm:py-24">
      <Reveal>
        <h2 className="text-center text-3xl font-semibold sm:text-4xl">{t.education.title}</h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-lavender-400 to-blush-400" />
      </Reveal>

      <div className="relative mx-auto mt-14 max-w-2xl">
        <div
          className="absolute left-4 top-2 h-[calc(100%-1rem)] w-1 rounded-full bg-gradient-to-b from-lavender-300 via-lavender-200 to-blush-300 sm:left-1/2 sm:-translate-x-1/2"
          aria-hidden="true"
        />
        <ol className="space-y-12">
          {t.education.items.map((item, i) => (
            <li key={item.period} className="relative">
              <Reveal delay={i * 120}>
                <div
                  className={`flex items-start gap-6 sm:items-center ${
                    i % 2 === 0 ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  <span
                    className="absolute left-4 top-2 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-lavender-400 to-blush-400 shadow-sm sm:left-1/2"
                    aria-hidden="true"
                  />
                  <div className={`hidden sm:block sm:w-1/2 ${i % 2 === 0 ? 'sm:pl-10' : ''}`}>
                    <span className="font-display text-lg font-semibold text-lavender-700">
                      {item.period}
                    </span>
                  </div>
                  <div className={`ml-10 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-10 sm:text-right' : 'sm:pl-10'}`}>
                    <div className="rounded-2xl border border-lavender-100 bg-white p-6 text-left shadow-soft transition-transform hover:-translate-y-1 hover:shadow-lift">
                      <span className="mb-2 block font-display text-base font-semibold text-lavender-700 sm:hidden">
                        {item.period}
                      </span>
                      <h3 className="text-base font-semibold leading-snug">{item.school}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
