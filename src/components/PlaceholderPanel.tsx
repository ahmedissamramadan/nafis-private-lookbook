import { useLang } from '../i18n/LanguageProvider';

interface PlaceholderPanelProps {
  shotTitle: string;
  description: string;
  aspectClass?: string;
}

export function PlaceholderPanel({
  shotTitle,
  description,
  aspectClass = 'aspect-[3/4]',
}: PlaceholderPanelProps) {
  const { t } = useLang();

  return (
    <div
      data-placeholder="true"
      role="img"
      aria-label={`${shotTitle}: ${description}`}
      className={`relative flex flex-col justify-between bg-walnut border border-plaster/20 p-6 md:p-8 ${aspectClass}`}
    >
      <img
        src="/assets/brand/nun-needle-gold.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-16 w-auto opacity-[0.12]"
      />

      <div className="relative z-10 flex items-center gap-3">
        <span className="h-px w-6 bg-gold" aria-hidden="true" />
        <span className="eyebrow text-gold">{t.collection.placeholderBadge}</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p className="f-display display-m text-ivory mb-3">{shotTitle}</p>
        <p className="f-body text-plaster max-w-[36ch]">{description}</p>
      </div>

      <div className="relative z-10">
        <span className="eyebrow text-plaster">{t.collection.inProduction}</span>
      </div>
    </div>
  );
}
