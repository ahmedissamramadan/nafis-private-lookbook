import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { Reveal } from './Reveal';
import { ArrowIcon } from './icons';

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
              className="border border-plaster/20 bg-navy p-8 md:p-10 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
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

              <button
                type="button"
                onClick={() => requestAllocation({ cityIdx: loc.cityIdx })}
                className="self-start inline-flex items-center gap-3 border border-ivory/40 px-6 py-3.5 eyebrow text-ivory hover:border-ivory hover:bg-obsidian transition-colors duration-300 cursor-pointer"
              >
                <span>{t.salons.requestCity.replace('{city}', loc.city)}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
