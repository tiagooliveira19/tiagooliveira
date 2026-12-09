import { useEffect, useState } from 'react';

const READING_LINE_RATIO = 0.35;
const PAGE_BOTTOM_TOLERANCE_PX = 24;

export function useScrollState(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [heroPassed, setHeroPassed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const heroElement = document.getElementById('top');
    let heroObserver: IntersectionObserver | null = null;

    if (heroElement && 'IntersectionObserver' in window) {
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

    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    // Seções curtas no fim da página nunca cruzam a linha de leitura, então a última seção só fica ativa ao chegar no fim.
    const updateActiveSection = () => {
      const isAtPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - PAGE_BOTTOM_TOLERANCE_PX;

      if (isAtPageBottom) {
        setActiveSection(sectionElements.at(-1)?.id ?? '');
        return;
      }

      const readingLineY = window.innerHeight * READING_LINE_RATIO;
      const currentSection = sectionElements
        .filter((element) => element.getBoundingClientRect().top <= readingLineY)
        .at(-1);
      setActiveSection(currentSection?.id ?? '');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      heroObserver?.disconnect();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [sectionIds]);

  return { activeSection, heroPassed };
}
