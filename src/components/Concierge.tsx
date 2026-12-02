import { useState, type FormEvent } from 'react';
import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';
import { saveSubmission } from '../lib/storage';
import { buildMessage, buildWaUrl } from '../lib/whatsapp';
import { Reveal } from './Reveal';
import { ArrowIcon, ChevronDownIcon } from './icons';

export function Concierge() {
  const { lang, t, L } = useLang();

  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState(t.concierge.cities[0]);
  const [piece, setPiece] = useState(L(collection.pieces[0].name));
  const [time, setTime] = useState(t.concierge.times[2]);
  const [reqType, setReqType] = useState<'appointment' | 'swatch'>('appointment');
  const [nameError, setNameError] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const pieceOptions = [
    ...collection.pieces.map((p) => `${p.number} ${L(p.name)}`),
    t.concierge.pieceAll,
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setNameError(true);
      return;
    }
    setNameError(false);

    const payload = {
      name: cleanName,
      title: title.trim(),
      city,
      piece,
      time,
      typeLabel: t.concierge.types[reqType],
    };

    const msg = buildMessage(lang, payload);
    saveSubmission(payload, lang);
    window.open(buildWaUrl(msg), '_blank', 'noopener,noreferrer');
    setSubmittedMsg(msg);
  };

  return (
    <section id="concierge" className="section border-t border-plaster/20">
      <div className="container-x max-w-[960px]">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.concierge.eyebrow}</p>
          <h2 className="f-display display-l text-ivory mb-6">{t.concierge.title}</h2>
          <p className="f-body text-plaster max-w-[52ch] mb-14">{t.concierge.intro}</p>
        </Reveal>

        {submittedMsg ? (
          <div aria-live="polite" className="border border-plaster/20 bg-navy p-8 md:p-12">
            <p className="f-display display-m text-ivory mb-6">{t.concierge.confirmation}</p>
            <details className="border-t border-plaster/20 pt-4">
              <summary className="eyebrow text-gold cursor-pointer select-none">
                {t.concierge.preview}
              </summary>
              <pre className="whitespace-pre-wrap f-body text-ivory/90 mt-4">{submittedMsg}</pre>
            </details>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <label htmlFor="c-name" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.name}
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(false);
                }}
                aria-invalid={nameError}
                aria-describedby={nameError ? 'c-name-err' : undefined}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory"
              />
              {nameError && (
                <p id="c-name-err" className="eyebrow text-plaster mt-2">
                  {t.concierge.required}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="c-title" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.title}{' '}
                <span className="text-plaster/60">({t.concierge.optional})</span>
              </label>
              <input
                id="c-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory"
              />
            </div>

            <div className="relative">
              <label htmlFor="c-city" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.city}
              </label>
              <select
                id="c-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 pe-8 f-body text-ivory cursor-pointer"
              >
                {t.concierge.cities.map((c) => (
                  <option key={c} value={c} className="bg-obsidian text-ivory">
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="w-4 h-4 text-plaster pointer-events-none absolute end-0 bottom-3.5" />
            </div>

            <div className="relative">
              <label htmlFor="c-piece" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.piece}
              </label>
              <select
                id="c-piece"
                value={piece}
                onChange={(e) => setPiece(e.target.value)}
                className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 pe-8 f-body text-ivory cursor-pointer"
              >
                {pieceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-obsidian text-ivory">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="w-4 h-4 text-plaster pointer-events-none absolute end-0 bottom-3.5" />
            </div>

            <div className="relative">
              <label htmlFor="c-time" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.time}
              </label>
              <select
                id="c-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 pe-8 f-body text-ivory cursor-pointer"
              >
                {t.concierge.times.map((tm) => (
                  <option key={tm} value={tm} className="bg-obsidian text-ivory">
                    {tm}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="w-4 h-4 text-plaster pointer-events-none absolute end-0 bottom-3.5" />
            </div>

            <div>
              <span id="c-type-label" className="eyebrow text-plaster block mb-3">
                {t.concierge.fields.type}
              </span>
              <div role="radiogroup" aria-labelledby="c-type-label" className="grid grid-cols-2 gap-4">
                {(['appointment', 'swatch'] as const).map((key) => {
                  const selected = reqType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setReqType(key)}
                      className={`border px-4 py-3 f-body text-start transition-colors cursor-pointer ${
                        selected
                          ? 'border-ivory bg-navy text-ivory'
                          : 'border-plaster/40 text-plaster hover:border-ivory/60'
                      }`}
                    >
                      {t.concierge.types[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-[18px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
              >
                <span>{t.concierge.submit}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
