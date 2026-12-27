import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MemoryExplorer, { MemoryArtwork } from '../components/MemoryExplorer.jsx';

export default function MemoryScene({
  data,
  onNext,
  onInteract,
  reducedMotion = false,
}) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [visitedIds, setVisitedIds] = useState([]);

  const items = data.items;
  const activeMemory = selectedIndex !== null ? items[selectedIndex] : null;

  const handleOpen = (index) => {
    setSelectedIndex(index);
    const id = items[index].id;
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onInteract?.('paper');
  };

  return (
    <section
      aria-label="Contact Sheet of Evenings"
      className="relative flex min-h-[100svh] w-full flex-col justify-between px-6 pb-24 pt-24 sm:px-12 sm:pt-28"
    >
      {/* Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-tungsten/85">
            {data.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light text-jasmine sm:text-5xl">
            {data.title}
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-mist sm:text-[13px]">
          {data.subtitle}
        </p>
      </motion.div>

      {/* Contact Sheet Film Print Gallery */}
      <div className="film-scroll mx-auto my-10 w-full max-w-6xl overflow-x-auto pb-4">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:items-center lg:gap-7 lg:py-6">
          {items.map((memory, index) => {
            const isVisited = visitedIds.includes(memory.id);
            const verticalOffset = index % 2 === 0 ? 'lg:-translate-y-4' : 'lg:translate-y-4';

            return (
              <motion.button
                key={memory.id}
                type="button"
                onClick={() => handleOpen(index)}
                initial={{ opacity: 0, y: 20, rotate: reducedMotion ? 0 : memory.tilt }}
                animate={{ opacity: 1, y: 0, rotate: reducedMotion ? 0 : memory.tilt }}
                transition={{
                  duration: 0.85,
                  delay: 0.14 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -6, rotate: 0 }}
                className={`group film-print relative flex shrink-0 flex-col p-2.5 pb-6 text-left transition-shadow duration-500 hover:shadow-[0_30px_75px_rgba(3,6,14,0.82)] lg:w-[248px] ${verticalOffset}`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0e1421]">
                  <MemoryArtwork
                    memory={memory}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle visited dot corner */}
                  {isVisited && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-tungsten shadow-[0_0_12px_rgba(214,169,114,0.9)]"
                    />
                  )}
                </div>

                <div className="mt-3.5 px-0.5">
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-ink/50">
                    <span>Frame {memory.frame}</span>
                    <span>{memory.date}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-normal leading-snug text-ink">
                    {memory.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-ink/58">{memory.location}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Footer progression */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-moonSilver/10 pt-5">
        <span className="text-[10px] uppercase tracking-[0.24em] text-mist/75">
          {visitedIds.length} of {items.length} frames opened
        </span>

        <button
          type="button"
          onClick={onNext}
          className="group inline-flex items-center gap-2.5 border-b border-tungsten/55 pb-1.5 text-[11px] uppercase tracking-[0.26em] text-jasmine transition-colors duration-300 hover:border-jasmine hover:text-tungsten"
        >
          <span>{data.nextLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-tungsten transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <MemoryExplorer
        memory={activeMemory}
        currentIndex={selectedIndex ?? 0}
        total={items.length}
        onClose={() => setSelectedIndex(null)}
        onPrev={() => {
          setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
          onInteract?.('paper');
        }}
        onNext={() => {
          setSelectedIndex((prev) => (prev + 1) % items.length);
          onInteract?.('paper');
        }}
      />
    </section>
  );
}
