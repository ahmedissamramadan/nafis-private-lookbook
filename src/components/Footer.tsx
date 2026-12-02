import { useLang } from '../i18n/LanguageProvider';

export function Footer() {
  const { t, toggle } = useLang();

  return (
    <footer className="border-t border-plaster/20 py-14">
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-6">
        <img src="/assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-6 w-auto" />
        <p className="eyebrow text-plaster">{t.footer.appointment}</p>
        <p className="eyebrow text-plaster">{t.footer.cities}</p>
        <button
          type="button"
          onClick={toggle}
          aria-label={t.nav.toggleAria}
          className="eyebrow text-gold border border-plaster/30 px-3 py-1.5 hover:border-gold transition-colors cursor-pointer"
        >
          {t.nav.toggleLabel}
        </button>
      </div>
    </footer>
  );
}
