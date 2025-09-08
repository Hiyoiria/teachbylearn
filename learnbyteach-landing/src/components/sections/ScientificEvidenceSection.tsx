import React, { useRef, useEffect, useState } from 'react';
import { SCIENTIFIC_EVIDENCE } from '@/content/copy';
import { ArrowRight } from 'lucide-react';

// Minimal, subtle carousel: horizontal scroll with snap + buttons (desktop)
const ScientificEvidenceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = () => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 0);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = containerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: amount * dir, behavior: 'smooth' });
  };

  return (
    <section id="evidence" className="py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-off-black mb-4 font-sans">
              {SCIENTIFIC_EVIDENCE.title}
            </h2>
            <p className="text-off-black/70 max-w-2xl leading-relaxed font-sans">
              {SCIENTIFIC_EVIDENCE.subtitle}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              aria-label="Previous"
              onClick={() => scrollBy(-1)}
              disabled={!canScrollPrev}
              className="p-3 rounded-full border border-light-gray/60 disabled:opacity-30 disabled:cursor-not-allowed hover:border-off-black/40 hover:bg-off-black/5 transition-colors"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <button
              aria-label="Next"
              onClick={() => scrollBy(1)}
              disabled={!canScrollNext}
              className="p-3 rounded-full border border-light-gray/60 disabled:opacity-30 disabled:cursor-not-allowed hover:border-off-black/40 hover:bg-off-black/5 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-1 px-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-light-gray/50"
          style={{ scrollBehavior: 'smooth' }}
        >
          {SCIENTIFIC_EVIDENCE.cards.map((card, idx) => (
            <article
              key={idx}
              className="group relative flex-shrink-0 w-[90%] sm:w-[70%] md:w-[40%] lg:w-[32%] snap-start bg-gradient-to-br from-white to-off-white/60 border border-light-gray/40 rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <p className="text-lg leading-relaxed font-medium text-off-black font-serif italic mb-6">
                  “{card.quote}”
                </p>
                <p className="text-sm text-off-black/60 font-sans mb-4">
                  {card.citation}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs uppercase tracking-wide text-off-black/40 font-semibold">Peer-reviewed</span>
                {/* Hidden link placeholder (per instruction: ignore links) */}
              </div>
              <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 group-hover:ring-brand-blue/30 transition-all"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScientificEvidenceSection;
