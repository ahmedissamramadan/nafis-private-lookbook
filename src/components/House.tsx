import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';

export function House() {
  const { t } = useLang();

  return (
    <section id="house" className="section border-t border-plaster/20">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.house.eyebrow}</p>
          <h2 className="f-display display-l text-ivory mb-14 lg:mb-20">{t.house.title}</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0 mb-16 lg:mb-24">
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

        {/* Atelier Craftsmanship Visual & Provenance Metrics */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-plaster/20 bg-navy">
            <figure className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-obsidian">
              <ResponsiveImage
                base="/assets/editorial/atelier-craft"
                alt={t.house.craftAlt}
                sizes="(min-width: 1024px) 55vw, 100vw"
                focal="50% 50%"
              />
              <figcaption className="absolute bottom-3 start-3 bg-obsidian/90 border border-plaster/25 px-3 py-1.5 eyebrow text-ivory">
                {t.house.craftCaption}
              </figcaption>
            </figure>

            <div className="lg:col-span-5 grid grid-cols-2 divide-x divide-y divide-plaster/20 rtl:divide-x-reverse">
              {t.house.metrics.map((metric) => (
                <div key={metric.label} className="p-6 md:p-8 flex flex-col justify-between gap-4">
                  <span dir="ltr" className="num text-gold text-3xl md:text-4xl block">
                    {metric.value}
                  </span>
                  <span className="eyebrow text-plaster">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
