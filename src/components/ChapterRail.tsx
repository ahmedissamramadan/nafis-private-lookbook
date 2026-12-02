import { useEffect, useState } from 'react';
import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';

export function ChapterRail() {
  const { L } = useLang();
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const ids = collection.pieces.map((p) => `piece-${p.number}`);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (!activeId) return null;

  return (
    <aside
      aria-label="Chapters"
      className="hidden xl:flex fixed end-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-5"
    >
      {collection.pieces.map((p) => {
        const targetId = `piece-${p.number}`;
        const isActive = activeId === targetId;
        return (
          <a
            key={p.id}
            href={`#${targetId}`}
            aria-label={`${p.number} ${L(p.name)}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center justify-end gap-2.5"
          >
            <span
              className={`num text-xs transition-colors duration-300 ${
                isActive ? 'text-gold' : 'text-plaster/60 group-hover:text-ivory'
              }`}
            >
              {p.number}
            </span>
            <span
              aria-hidden="true"
              className={`h-px transition-all duration-300 ${
                isActive ? 'w-6 bg-gold' : 'w-3 bg-plaster/30 group-hover:bg-ivory'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
