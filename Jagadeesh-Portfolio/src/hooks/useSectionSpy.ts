import { useEffect, useState } from 'react';
import type { SectionKey } from '../data/portfolioData';

export function useSectionSpy(order: SectionKey[]): string {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const ids = ['hero', ...order];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [order]);

  return activeId;
}
