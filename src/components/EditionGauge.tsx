import { useLang } from '../i18n/LanguageProvider';

interface EditionGaugeProps {
  cap: number;
  allocated: number;
}

export function EditionGauge({ cap, allocated }: EditionGaugeProps) {
  const { t } = useLang();
  const remaining = Math.max(0, cap - allocated);
  const label = t.collection.gauge
    .replace('{remaining}', String(remaining))
    .replace('{cap}', String(cap));

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={cap}
      aria-valuenow={remaining}
      aria-label={label}
      className="my-8"
    >
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <span className="f-body text-ivory">{label}</span>
        <span dir="ltr" className="num text-gold text-base">
          {pad(remaining)} / {pad(cap)}
        </span>
      </div>
      <div className="flex items-center">
        {Array.from({ length: cap }).map((_, idx) => {
          const isAllocated = idx < allocated;
          return (
            <span
              key={idx}
              aria-hidden="true"
              className={`h-0.5 w-8 me-1.5 ${isAllocated ? 'bg-plaster/30' : 'bg-gold'}`}
            />
          );
        })}
      </div>
    </div>
  );
}
