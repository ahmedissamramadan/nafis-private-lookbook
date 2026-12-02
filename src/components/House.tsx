import { useLang } from '../i18n/LanguageProvider';
import { Reveal } from './Reveal';

export function House() {
  const { t } = useLang();

  return (
    <section id="house" className="section border-t border-plaster/20">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.house.eyebrow}</p>
          <h2 className="f-display display-l text-ivory mb-16 lg:mb-24">{t.house.title}</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0">
          {t.house.principles.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.12}
              className={idx > 0 ? 'lg:border-s lg:border-plaster/20 lg:ps-10 lg:pe-8' : 'lg:pe-8'}
            >
              <span className="num text-gold text-sm block mb-6">0{idx + 1}</span>
              <h3 className="f-display display-m text-ivory mb-4">{item.title}</h3>
              <p className="f-body text-ivory/90">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
