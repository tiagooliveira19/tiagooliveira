import { useEffect, useState } from 'react';

export function useScrollState(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [heroPassed, setHeroPassed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const heroElement = document.getElementById('top');
    let heroObserver: IntersectionObserver | null = null;

    if (heroElement) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          setHeroPassed(!entry.isIntersecting);
        },
        {
          threshold: 0,
          rootMargin: '-20% 0px 0px 0px',
        },
      );
      heroObserver.observe(heroElement);
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const visibleRatios = new Map<string, number>();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });

        let bestId = '';
        let bestRatio = 0;

        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: '-18% 0px -45% 0px',
      },
    );

    elements.forEach((element) => sectionObserver.observe(element));

    return () => {
      heroObserver?.disconnect();
      sectionObserver.disconnect();
    };
  }, [sectionIds]);

  return { activeSection, heroPassed };
}
