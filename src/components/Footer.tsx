import { Linkedin, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLang } from '@/i18n';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-lavender-900 text-lavender-100">
      <div className="section-shell py-16 sm:py-20">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">{t.footer.contact}</h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blush-400 to-lavender-400" />
            <a
              href="https://www.linkedin.com/in/dilyara-amankosova-6b13aa35a?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-lavender-500 to-blush-500 px-7 py-3 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
              {t.footer.linkedin}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 flex max-w-2xl items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-blush-300" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {t.footer.privacyTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender-200">{t.footer.privacy}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-lavender-300">
          <p>
            © {year} {t.hero.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
