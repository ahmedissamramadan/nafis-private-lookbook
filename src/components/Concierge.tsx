import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import collection from '../content/collection.json';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { saveSubmission } from '../lib/storage';
import { buildMessage, buildWaUrl } from '../lib/whatsapp';
import { Reveal } from './Reveal';
import { ArrowIcon, CheckIcon, ChevronDownIcon, CopyIcon } from './icons';

interface HairlineSelectOption {
  value: string;
  label: string;
}

interface HairlineSelectProps {
  id: string;
  label: string;
  value: string;
  options: HairlineSelectOption[];
  onChange: (value: string) => void;
}

function HairlineSelect({ id, label, value, options, onChange }: HairlineSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor={id} className="eyebrow text-plaster block mb-2">
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory text-start cursor-pointer"
      >
        <span className="truncate">{current?.label}</span>
        <ChevronDownIcon
          className={`w-4 h-4 text-plaster shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180 text-gold' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute inset-x-0 top-full z-30 mt-1 bg-navy border border-plaster/30 divide-y divide-plaster/15 max-h-64 overflow-y-auto"
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-start f-body flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-obsidian text-gold'
                      : 'text-ivory hover:bg-obsidian/70'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <CheckIcon className="w-3.5 h-3.5 text-gold shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function Concierge() {
  const { lang, dir, t, L } = useLang();
  const { selectedIds, note, setNote, monogram, setMonogram, prefill } = useDossier();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [title, setTitle] = useState('');
  const [cityIdx, setCityIdx] = useState(0);
  const [pieceKey, setPieceKey] = useState<string>(collection.pieces[0].id);
  const [timeIdx, setTimeIdx] = useState(2);
  const [date, setDate] = useState('');
  const [reqType, setReqType] = useState<'appointment' | 'swatch'>('appointment');
  const [nameError, setNameError] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.pieceId) {
      setPieceKey(prefill.pieceId);
    } else if (selectedIds.length > 0) {
      setPieceKey('dossier');
    }
    if (typeof prefill.cityIdx === 'number') {
      setCityIdx(prefill.cityIdx);
    }
    if (prefill.reqType) {
      setReqType(prefill.reqType);
    }
    setSubmittedMsg(null);
  }, [prefill, selectedIds.length]);

  const cityOptions = useMemo(
    () => t.concierge.cities.map((c, idx) => ({ value: String(idx), label: c })),
    [t.concierge.cities]
  );

  const timeOptions = useMemo(
    () => t.concierge.times.map((tm, idx) => ({ value: String(idx), label: tm })),
    [t.concierge.times]
  );

  const pieceOptions = useMemo(() => {
    const base = collection.pieces.map((p) => ({
      value: p.id,
      label: `${p.number} ${L(p.name)}`,
    }));
    const list: HairlineSelectOption[] = [];
    if (selectedIds.length > 0) {
      list.push({
        value: 'dossier',
        label: t.concierge.pieceDossier.replace('{count}', String(selectedIds.length)),
      });
    }
    list.push(...base, { value: 'all', label: t.concierge.pieceAll });
    return list;
  }, [L, selectedIds.length, t.concierge.pieceAll, t.concierge.pieceDossier]);

  const resolvePieceLabel = () => {
    if (pieceKey === 'dossier' && selectedIds.length > 0) {
      const names = collection.pieces
        .filter((p) => selectedIds.includes(p.id))
        .map((p) => `${p.number} ${L(p.name)}`);
      return names.join(' / ');
    }
    if (pieceKey === 'all') return t.concierge.pieceAll;
    const found = collection.pieces.find((p) => p.id === pieceKey);
    return found ? `${found.number} ${L(found.name)}` : t.concierge.pieceAll;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const hasNameErr = !cleanName;
    const hasContactErr = !cleanContact;
    setNameError(hasNameErr);
    setContactError(hasContactErr);
    if (hasNameErr || hasContactErr) return;

    const payload = {
      name: cleanName,
      contact: cleanContact,
      title: title.trim(),
      city: t.concierge.cities[cityIdx] ?? t.concierge.cities[0],
      piece: resolvePieceLabel(),
      time: t.concierge.times[timeIdx] ?? t.concierge.times[0],
      date: date.trim(),
      monogram: monogram.trim(),
      typeLabel: t.concierge.types[reqType],
      note: note.trim(),
    };

    const msg = buildMessage(lang, payload);
    saveSubmission(payload, lang);
    const waUrl = buildWaUrl(msg);
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
    setSubmittedMsg(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMsg) return;
    try {
      await navigator.clipboard.writeText(submittedMsg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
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
            <details open className="border-t border-plaster/20 pt-4 mb-8">
              <summary className="eyebrow text-gold cursor-pointer select-none">
                {t.concierge.preview}
              </summary>
              <pre
                dir={dir}
                className="whitespace-pre-wrap f-body text-ivory/90 mt-4 bg-obsidian border border-plaster/20 p-5"
              >
                {submittedMsg}
              </pre>
            </details>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-3 border border-ivory/40 px-6 py-3.5 eyebrow text-ivory hover:border-ivory hover:bg-obsidian transition-colors cursor-pointer"
              >
                {copied ? (
                  <CheckIcon className="w-4 h-4 text-gold" />
                ) : (
                  <CopyIcon className="w-4 h-4 text-gold" />
                )}
                <span>{copied ? t.concierge.copied : t.concierge.copyMessage}</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmittedMsg(null)}
                className="eyebrow text-plaster hover:text-ivory transition-colors px-4 py-3 cursor-pointer"
              >
                {t.concierge.newRequest}
              </button>
            </div>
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
                <p id="c-name-err" className="eyebrow text-gold mt-2">
                  {t.concierge.required}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="c-contact" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.contact}
              </label>
              <input
                id="c-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (contactError) setContactError(false);
                }}
                placeholder={t.concierge.contactPlaceholder}
                aria-invalid={contactError}
                aria-describedby={contactError ? 'c-contact-err' : undefined}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory placeholder:text-plaster/50"
              />
              {contactError && (
                <p id="c-contact-err" className="eyebrow text-gold mt-2">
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

            <HairlineSelect
              id="c-city"
              label={t.concierge.fields.city}
              value={String(cityIdx)}
              options={cityOptions}
              onChange={(val) => setCityIdx(Number(val))}
            />

            <HairlineSelect
              id="c-piece"
              label={t.concierge.fields.piece}
              value={pieceKey}
              options={pieceOptions}
              onChange={setPieceKey}
            />

            <HairlineSelect
              id="c-time"
              label={t.concierge.fields.time}
              value={String(timeIdx)}
              options={timeOptions}
              onChange={(val) => setTimeIdx(Number(val))}
            />

            <div>
              <label htmlFor="c-date" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.date}{' '}
                <span className="text-plaster/60">({t.concierge.optional})</span>
              </label>
              <input
                id="c-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory [color-scheme:dark]"
              />
            </div>

            <div>
              <label htmlFor="c-monogram" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.monogram}{' '}
                <span className="text-plaster/60">({t.concierge.optional})</span>
              </label>
              <input
                id="c-monogram"
                type="text"
                maxLength={32}
                value={monogram}
                onChange={(e) => setMonogram(e.target.value)}
                placeholder={t.concierge.monogramPlaceholder}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory placeholder:text-plaster/50"
              />
            </div>

            <div className="md:col-span-2">
              <span id="c-type-label" className="eyebrow text-plaster block mb-3">
                {t.concierge.fields.type}
              </span>
              <div role="radiogroup" aria-labelledby="c-type-label" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(['appointment', 'swatch'] as const).map((key) => {
                  const selected = reqType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setReqType(key)}
                      className={`border px-5 py-4 f-body text-start transition-colors cursor-pointer ${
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

            <div className="md:col-span-2">
              <label htmlFor="c-note" className="eyebrow text-plaster block mb-2">
                {t.concierge.fields.note}{' '}
                <span className="text-plaster/60">({t.concierge.optional})</span>
              </label>
              <textarea
                id="c-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.concierge.notePlaceholder}
                className="w-full bg-transparent border-0 border-b border-plaster/40 focus:border-gold outline-none py-3 f-body text-ivory placeholder:text-plaster/50 resize-none"
              />
            </div>

            <div className="md:col-span-2 pt-2">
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
