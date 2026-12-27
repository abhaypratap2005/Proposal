import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

/**
 * Painterly minimal mood plates rendered inside matte film frames
 * whenever `memory.image` is null or fails to load.
 */
export function MemoryArtwork({ memory, className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [memory?.image]);

  if (memory?.image && !failed) {
    return (
      <img
        src={memory.image}
        alt={memory.title}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const mood = memory?.mood || 'rainWindow';

  if (mood === 'cityDusk') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{
          background:
            'linear-gradient(180deg, #121a2b 0%, #242b3d 52%, #59443e 88%, #1a1820 100%)',
        }}
      >
        <div
          className="absolute bottom-[28%] left-[18%] h-24 w-24 rounded-full blur-2xl"
          style={{ background: 'rgba(214, 169, 114, 0.36)' }}
        />
        <svg viewBox="0 0 240 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path
            d="M0 180 V128 H22 V114 H48 V126 H66 V108 H92 V132 H118 V118 H144 V130 H168 V106 H196 V124 H216 V114 H240 V180 Z"
            fill="#0b0f19"
            opacity="0.88"
          />
          {[32, 74, 84, 126, 174, 184, 224].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={122 + (i % 3) * 8}
              width="3"
              height="4"
              fill="#D6A972"
              opacity={0.45 + (i % 3) * 0.2}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (mood === 'jasmineMist') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{
          background:
            'radial-gradient(circle at 68% 30%, rgba(242, 237, 228, 0.24) 0%, transparent 50%), linear-gradient(160deg, #161e2e 0%, #242b3c 60%, #2d2632 100%)',
        }}
      >
        <svg viewBox="0 0 240 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M22 150 Q 95 95 210 38" fill="none" stroke="rgba(232,236,244,0.18)" strokeWidth="1" />
          {[
            [64, 122, -18, 9],
            [114, 88, 22, 11],
            [158, 66, -10, 8],
            [188, 48, 30, 6],
            [92, 110, 40, 6],
          ].map(([cx, cy, rot, r], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={r}
              ry={r * 0.62}
              transform={`rotate(${rot} ${cx} ${cy})`}
              fill="#F2EDE4"
              opacity={0.38 + (i % 3) * 0.16}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (mood === 'moonTerrace') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{
          background:
            'radial-gradient(circle at 52% 34%, rgba(232, 236, 244, 0.34) 0%, transparent 45%), linear-gradient(180deg, #0d1423 0%, #182338 58%, #0b101b 100%)',
        }}
      >
        <div
          className="absolute left-1/2 top-[22%] h-14 w-14 -translate-x-1/2 rounded-full opacity-80 blur-[1px]"
          style={{
            background:
              'radial-gradient(circle at 38% 35%, #F2EDE4 0%, #CFD6E3 68%, rgba(135,151,172,0.3) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[34%] opacity-75"
          style={{
            background:
              'linear-gradient(180deg, rgba(232,236,244,0.08) 0%, rgba(7,11,19,0.95) 28%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-[26%] h-px bg-moonSilver/20" />
      </div>
    );
  }

  if (mood === 'warmLamp') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{
          background:
            'radial-gradient(circle at 46% 62%, rgba(214, 169, 114, 0.42) 0%, rgba(185, 138, 84, 0.14) 36%, transparent 66%), linear-gradient(170deg, #101522 0%, #1b1d29 65%, #121016 100%)',
        }}
      >
        <div className="absolute bottom-[28%] left-[44%] h-3 w-3 rounded-full bg-[#F2EDE4] shadow-[0_0_24px_8px_rgba(214,169,114,0.45)]" />
        <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#090b10]/85" />
      </div>
    );
  }

  // Default: rainWindow
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(155deg, #0d1424 0%, #1a2438 56%, #2b2735 100%)',
      }}
    >
      <div
        className="absolute left-[18%] top-[18%] h-32 w-20 -rotate-12 blur-xl"
        style={{ background: 'rgba(232, 236, 244, 0.14)' }}
      />
      <svg viewBox="0 0 240 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <line x1="120" y1="0" x2="120" y2="180" stroke="#080c15" strokeWidth="5" opacity="0.65" />
        <line x1="0" y1="96" x2="240" y2="96" stroke="#080c15" strokeWidth="4" opacity="0.55" />
        {[34, 62, 88, 152, 178, 204].map((x, i) => (
          <line
            key={x}
            x1={x}
            y1={(i * 29) % 70}
            x2={x - 10}
            y2={((i * 29) % 70) + 52}
            stroke="rgba(232,236,244,0.22)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

export default function MemoryExplorer({
  memory,
  currentIndex,
  total,
  onClose,
  onPrev,
  onNext,
}) {
  useEffect(() => {
    if (!memory) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [memory, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid w-full max-w-4xl overflow-hidden border border-moonSilver/14 bg-[#0d121f] shadow-paper-sheet md:grid-cols-[1.12fr_1fr]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-moonSilver/15 bg-abyss/70 text-mist transition-colors hover:border-tungsten/50 hover:text-moonSilver"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {/* Matte print presentation */}
            <div className="bg-[#090d16] p-5 sm:p-7">
              <div className="film-print p-2.5 pb-8 sm:p-3 sm:pb-10">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <MemoryArtwork memory={memory} />
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-ink/55">
                  <span>Frame {memory.frame}</span>
                  <span>{memory.date}</span>
                </div>
              </div>
            </div>

            {/* Editorial story caption */}
            <div className="flex flex-col justify-between p-6 sm:p-9">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-tungsten/85">
                  Frame {memory.frame} · {memory.date}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-light text-moonSilver sm:text-4xl">
                  {memory.title}
                </h3>
                {memory.location && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-mist">
                    <MapPin className="h-3.5 w-3.5 text-tungsten/70" />
                    {memory.location}
                  </p>
                )}

                <div className="my-6 h-px w-12 bg-tungsten/45" />

                <p className="font-serif text-xl leading-relaxed text-moonSilver/86">
                  {memory.caption}
                </p>

                {!memory.image && (
                  <p className="mt-5 text-[11px] leading-relaxed text-mist/70">
                    Replace <code className="text-moonSilver/80">image: null</code> inside{' '}
                    <code className="text-moonSilver/80">proposalData.js</code> with your own photograph.
                  </p>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-moonSilver/10 pt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-tungsten"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="text-[10px] tracking-[0.26em] text-mist/65">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-tungsten"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
