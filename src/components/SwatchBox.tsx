import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { ArrowIcon } from './icons';

export function SwatchBox() {
  const { t } = useLang();
  const { requestAllocation } = useDossier();

  return (
    <section id="swatch-box" className="section border-t border-plaster/20 bg-obsidian">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-plaster/20 bg-navy">
              <ResponsiveImage
                base="/assets/editorial/swatch-box"
                alt={t.swatchBox.imageAlt}
                sizes="(min-width: 1024px) 46vw, 100vw"
                focal="50% 50%"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="eyebrow text-plaster mb-4">{t.swatchBox.eyebrow}</p>
            <h2 className="f-display display-l text-ivory mb-6">{t.swatchBox.title}</h2>
            <p className="f-body text-ivory/90 mb-8">{t.swatchBox.body}</p>

            <ul className="space-y-4 border-y border-plaster/20 py-6 mb-10">
              {t.swatchBox.items.map((item, idx) => (
                <li key={item} className="flex items-start gap-4 f-body text-ivory/90">
                  <span className="num text-gold text-sm mt-1 shrink-0">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => requestAllocation({ reqType: 'swatch' })}
              className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-[18px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
            >
              <span>{t.swatchBox.cta}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
