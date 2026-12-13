import { useEffect, useState } from 'react';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { BookmarkIcon, CloseIcon, MenuIcon, SearchIcon } from './icons';

const SECTION_IDS = ['house', 'collection', 'ritual', 'salons', 'concierge'] as const;

export function Nav() {
  const { t, toggle } = useLang();
  const { selectedIds, setDossierOpen, setSearchOpen } = useDossier();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const links = [
    { id: 'house', href: '#house', label: t.nav.house },
    { id: 'collection', href: '#collection', label: t.nav.collection },
    { id: 'ritual', href: '#ritual', label: t.nav.ritual },
    { id: 'salons', href: '#salons', label: t.nav.salons },
    { id: 'concierge', href: '#concierge', label: t.nav.concierge },
  ];

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-colors duration-300 ${
          scrolled
            ? 'bg-obsidian border-b border-plaster/20'
            : 'bg-obsidian/92 lg:bg-obsidian/80 border-b border-plaster/10'
        }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-4">
          <a href="#top" className="inline-flex items-center shrink-0" aria-label={t.meta.title}>
            <img
              src="assets/brand/nun-needle-gold.svg"
              alt={t.meta.title}
              className="h-7 w-auto"
            />
          </a>

          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap eyebrow ltr:tracking-[0.16em] xl:ltr:tracking-[0.24em] transition-colors duration-300 ${
                    isActive ? 'text-ivory' : 'text-plaster hover:text-ivory'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-gold"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.searchAria}
              className="p-2 text-plaster hover:text-ivory transition-colors duration-300 cursor-pointer"
            >
              <SearchIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              aria-label={t.nav.dossierAria}
              className="inline-flex items-center gap-2 border border-plaster/30 px-3 py-1.5 text-ivory hover:border-ivory transition-colors duration-300 cursor-pointer"
            >
              <BookmarkIcon
                className={`w-3.5 h-3.5 ${selectedIds.length > 0 ? 'text-gold' : 'text-plaster'}`}
                filled={selectedIds.length > 0}
              />
              <span className="hidden sm:inline eyebrow text-ivory">{t.nav.dossierLabel}</span>
              {selectedIds.length > 0 && (
                <span dir="ltr" className="num text-gold text-xs">
                  0{selectedIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggle}
              aria-label={t.nav.toggleAria}
              className="hidden lg:inline-flex eyebrow text-gold border border-plaster/30 px-3 py-1.5 hover:border-gold transition-colors duration-300 cursor-pointer"
            >
              {t.nav.toggleLabel}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="lg:hidden p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          className="fixed inset-0 z-50 bg-obsidian flex flex-col justify-between p-8"
        >
          <div className="flex items-center justify-between border-b border-plaster/20 pb-5">
            <img src="assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-7 w-auto" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.nav.close}
              className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 my-auto">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="f-display display-m text-ivory hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="border-t border-plaster/20 pt-6 flex items-center justify-between">
            <span className="eyebrow text-plaster">{t.footer.appointment}</span>
            <button
              type="button"
              onClick={() => {
                toggle();
                setMenuOpen(false);
              }}
              aria-label={t.nav.toggleAria}
              className="eyebrow text-gold border border-plaster/30 px-4 py-2 cursor-pointer"
            >
              {t.nav.toggleLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
