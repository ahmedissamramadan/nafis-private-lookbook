import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { ArrowIcon } from './icons';

const SALON_IMAGES = [
  '/assets/editorial/salon-cairo',
  '/assets/editorial/salon-riyadh',
  '/assets/editorial/salon-dubai',
] as const;

export function Salons() {
  const { t } = useLang();
  const { requestAllocation } = useDossier();

  return (
    <section id="salons" className="section border-t border-plaster/20">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.salons.eyebrow}</p>
          <h2 className="f-display display-l text-ivory mb-6">{t.salons.title}</h2>
          <p className="f-body text-plaster max-w-[58ch] mb-16 lg:mb-20">{t.salons.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.salons.locations.map((loc, idx) => (
            <Reveal
              key={loc.city}
              delay={idx * 0.1}
              className="border border-plaster/20 bg-navy flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-obsidian border-b border-plaster/20">
                  <ResponsiveImage
                    base={SALON_IMAGES[idx] ?? SALON_IMAGES[0]}
                    alt={`${loc.city} - ${loc.district}`}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    focal="50% 50%"
                  />
                </div>

                <div className="p-8 md:p-9">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-6 bg-gold" aria-hidden="true" />
                    <span className="num text-gold text-sm">0{idx + 1}</span>
                  </div>
                  <h3 className="f-display display-m text-ivory mb-2">{loc.city}</h3>
                  <p className="eyebrow text-plaster mb-6">{loc.district}</p>
                  <div className="border-t border-plaster/20 pt-5 space-y-3">
                    <p className="f-body text-ivory/90">{loc.mode}</p>
                    <p className="text-sm text-plaster">{loc.hours}</p>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8 md:px-9 md:pb-9">
                <button
                  type="button"
                  onClick={() => requestAllocation({ cityIdx: loc.cityIdx })}
                  className="inline-flex items-center gap-3 border border-ivory/40 px-6 py-3.5 eyebrow text-ivory hover:border-ivory hover:bg-obsidian transition-colors duration-300 cursor-pointer"
                >
                  <span>{t.salons.requestCity.replace('{city}', loc.city)}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
