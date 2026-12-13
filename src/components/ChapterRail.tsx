import { useEffect, useState } from 'react';
import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';

export function ChapterRail() {
  const { L } = useLang();
  const [inCollection, setInCollection] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInCollection(entry.isIntersecting);
          }
        },
        { rootMargin: '-15% 0px -15% 0px', threshold: 0 }
      );
      sectionObserver.observe(collectionEl);

      const ids = collection.pieces.map((p) => `piece-${p.number}`);
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));

      const pieceObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          }
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      );

      elements.forEach((el) => pieceObserver.observe(el));
      return () => {
        sectionObserver.disconnect();
        pieceObserver.disconnect();
      };
    }
  }, []);

  if (!inCollection || !activeId) return null;

  return (
    <aside
      aria-label="Chapters"
      className="hidden 2xl:flex fixed end-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-4 bg-obsidian/90 border border-plaster/20 px-3 py-4"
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
                isActive ? 'w-5 bg-gold' : 'w-2.5 bg-plaster/30 group-hover:bg-ivory'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
