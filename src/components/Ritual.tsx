import { useLang } from '../i18n/LanguageProvider';
import { Reveal } from './Reveal';

export function Ritual() {
  const { t } = useLang();

  return (
    <section id="ritual" className="section bg-navy border-t border-plaster/20">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.ritual.eyebrow}</p>
          <h2 className="f-display display-l text-ivory mb-16 lg:mb-24">{t.ritual.title}</h2>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {t.ritual.steps.map((step, idx) => (
            <li key={step.title} className="border-t border-plaster/20 pt-8">
              <Reveal delay={idx * 0.12}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                  <span className="num text-gold text-sm">0{idx + 1}</span>
                </div>
                <h3 className="f-display display-m text-ivory mb-4">{step.title}</h3>
                <p className="f-body text-ivory/90">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
