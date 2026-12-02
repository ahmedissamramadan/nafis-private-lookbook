import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageProvider';
import { CloseIcon, MenuIcon } from './icons';

export function Nav() {
  const { t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    { href: '#house', label: t.nav.house },
    { href: '#collection', label: t.nav.collection },
    { href: '#ritual', label: t.nav.ritual },
    { href: '#concierge', label: t.nav.concierge },
  ];

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-colors duration-300 ${
          scrolled ? 'bg-obsidian/95 border-b border-plaster/20' : 'bg-transparent'
        }`}
      >
        <div className="container-x flex h-full items-center justify-between">
          <a href="#top" className="inline-flex items-center" aria-label={t.meta.title}>
            <img
              src="/assets/brand/nun-needle-gold.svg"
              alt={t.meta.title}
              className="h-7 w-auto"
            />
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="eyebrow text-plaster hover:text-ivory transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={toggle}
              aria-label={t.nav.toggleAria}
              className="eyebrow text-gold border border-plaster/30 px-3 py-1.5 hover:border-gold transition-colors duration-300 cursor-pointer"
            >
              {t.nav.toggleLabel}
            </button>
          </div>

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
      </nav>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          className="fixed inset-0 z-50 bg-obsidian flex flex-col justify-between p-8"
        >
          <div className="flex items-center justify-between">
            <img src="/assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-7 w-auto" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.nav.close}
              className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-8 my-auto">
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
