import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function LittleThingsScene({ data, onNext, onInteract }) {
  const [activeNoteId, setActiveNoteId] = useState(data.lanternNotes[0]?.id || null);
  const [seenNoteIds, setSeenNoteIds] = useState([data.lanternNotes[0]?.id].filter(Boolean));
  const [openedChits, setOpenedChits] = useState([]);

  const activeNote =
    data.lanternNotes.find((n) => n.id === activeNoteId) || data.lanternNotes[0];

  const handleSelectNote = (note) => {
    setActiveNoteId(note.id);
    setSeenNoteIds((prev) => (prev.includes(note.id) ? prev : [...prev, note.id]));
    onInteract?.('lantern');
  };

  const handleToggleChit = (id) => {
    setOpenedChits((prev) => {
      if (prev.includes(id)) return prev;
      onInteract?.('paper');
      return [...prev, id];
    });
  };

  return (
    <section
      aria-label="Quiet Details"
      className="relative flex min-h-[100svh] w-full flex-col justify-between px-6 pb-24 pt-24 sm:px-12 sm:pt-28"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.32em] text-tungsten/85">
          {data.eyebrow}
        </p>
        <h2 className="mt-2.5 font-serif text-4xl font-light text-jasmine sm:text-5xl">
          {data.title}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-mist sm:text-[13px]">
          {data.subtitle}
        </p>
      </motion.div>

      {/* Delicate Strung Brass Wire of Quiet Notes */}
      <div className="mx-auto my-8 w-full max-w-3xl">
        <div className="relative flex items-center justify-between px-2 sm:px-6">
          {/* Thin hairline string */}
          <span
            aria-hidden="true"
            className="absolute inset-x-4 top-3.5 h-px bg-gradient-to-r from-transparent via-moonSilver/24 to-transparent sm:inset-x-8"
          />

          {data.lanternNotes.map((item) => {
            const isActive = item.id === activeNoteId;
            const isSeen = seenNoteIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNote(item)}
                aria-label={`${item.index}: ${item.label}`}
                aria-pressed={isActive}
                className="group relative z-10 flex flex-col items-center gap-3 px-2 focus-visible:rounded"
              >
                {/* Warm hanging point */}
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-500 ${
                    isActive
                      ? 'border-tungsten bg-tungsten/25 shadow-[0_0_26px_rgba(214,169,114,0.55)]'
                      : isSeen
                      ? 'border-moonSilver/35 bg-monsoon/80'
                      : 'border-moonSilver/18 bg-slateNight/90 group-hover:border-tungsten/60'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                      isActive
                        ? 'bg-jasmine'
                        : isSeen
                        ? 'bg-tungsten/80'
                        : 'bg-moonSilver/45 group-hover:bg-tungsten'
                    }`}
                  />
                </span>
                <span
                  className={`text-[10px] tracking-[0.22em] transition-colors ${
                    isActive ? 'text-tungsten' : 'text-mist/70 group-hover:text-moonSilver'
                  }`}
                >
                  {item.index}
                </span>
              </button>
            );
          })}
        </div>

        {/* Open poetic reveal (no heavy card box) */}
        <div className="mx-auto mt-8 min-h-[126px] max-w-xl border-y border-moonSilver/10 px-4 py-7 text-center">
          <AnimatePresence mode="wait">
            {activeNote && (
              <motion.div
                key={activeNote.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-tungsten/80">
                  {activeNote.label}
                </p>
                <p className="mt-3 font-serif text-xl font-light italic leading-relaxed text-jasmine/92 sm:text-2xl">
                  “{activeNote.note}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Folded Cotton Paper Chits */}
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
        {data.chits.map((chit, idx) => {
          const isOpen = openedChits.includes(chit.id);
          return (
            <motion.button
              key={chit.id}
              type="button"
              onClick={() => handleToggleChit(chit.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 + idx * 0.1 }}
              whileHover={{ y: -3 }}
              aria-expanded={isOpen}
              className="paper-chit group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-[2px] p-6 text-left transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(3,6,14,0.68)]"
            >
              {/* Folded top-right dog-ear detail */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-b border-l border-[#8f785c]/25 bg-gradient-to-bl from-[#bfb098] to-[#ded2be]"
              />

              <div className="flex items-center justify-between">
                <span className="font-serif text-sm italic text-[#6d5940]">
                  {chit.number}
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#5e5041]/70">
                  {isOpen ? 'Unfolded' : 'Tap to unfold'}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.div
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6"
                  >
                    <p className="font-serif text-2xl font-normal text-ink">
                      {chit.title}
                    </p>
                    <div className="mt-3 h-px w-10 bg-[#8c704c]/45 transition-all duration-500 group-hover:w-16" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4"
                  >
                    <p className="font-handwriting text-[1.4rem] leading-snug text-[#222733]">
                      {chit.message}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Advance CTA */}
      <div className="mx-auto mt-10 flex justify-center">
        <button
          type="button"
          onClick={onNext}
          className="group inline-flex items-center gap-2.5 border-b border-tungsten/55 pb-1.5 text-[11px] uppercase tracking-[0.26em] text-jasmine transition-colors duration-300 hover:border-jasmine hover:text-tungsten"
        >
          <span>{data.nextLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-tungsten transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
}
