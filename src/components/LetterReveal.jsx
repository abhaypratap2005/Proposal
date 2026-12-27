import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

/**
 * Tactile cotton-paper letter resting under dim moonlight & warm lamp edge.
 * Uses deep charcoal ink on muted ivory parchment for unmistakable cinematic contrast.
 */
export default function LetterReveal({
  dateLabel,
  salutation,
  paragraphs,
  closing,
  signature,
  reducedMotion = false,
  onComplete,
}) {
  const fullText = useMemo(
    () => [salutation, ...paragraphs, `${closing}\n${signature}`].join('\n\n'),
    [closing, paragraphs, salutation, signature]
  );

  const [charCount, setCharCount] = useState(reducedMotion ? fullText.length : 0);
  const [isPaused, setIsPaused] = useState(false);

  const isComplete = charCount >= fullText.length;

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(fullText.length);
      onComplete?.();
      return undefined;
    }
    if (isPaused || isComplete) {
      if (isComplete) onComplete?.();
      return undefined;
    }

    const ch = fullText[charCount] || '';
    const delay =
      ch === '\n'
        ? 210
        : ch === '.' || ch === '?' || ch === '!'
        ? 185
        : ch === ',' || ch === '—'
        ? 105
        : 26 + (charCount % 15);

    const timer = window.setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 1, fullText.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, fullText, isComplete, isPaused, onComplete, reducedMotion]);

  const blocks = fullText.slice(0, charCount).split('\n\n');

  const handleRevealAll = () => {
    setCharCount(fullText.length);
    setIsPaused(false);
    onComplete?.();
  };

  return (
    <article className="cotton-letter relative mx-auto w-full max-w-2xl rounded-[3px] px-7 py-9 sm:px-12 sm:py-14">
      {/* Subtle vertical margin rule evoking stationery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-5 top-10 hidden w-px bg-[#8c7559]/18 sm:block"
      />

      {/* Subtle top fold crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-[#7a654a]/16 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-gradient-to-r from-transparent via-[#7a654a]/14 to-transparent"
      />

      {/* Header bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#7a654a]/22 pb-4">
        <span className="font-serif text-xs italic tracking-[0.14em] text-[#594b3b]">
          {dateLabel}
        </span>

        {!isComplete && (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#4b4238]/75 transition-colors hover:text-[#1e2430]"
            >
              {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={handleRevealAll}
              className="text-[10px] uppercase tracking-[0.2em] text-[#785934] underline underline-offset-4 transition-colors hover:text-[#1e2430]"
            >
              Unfold all
            </button>
          </div>
        )}
      </div>

      {/* Handwritten ink body */}
      <div className="min-h-[300px] sm:min-h-[340px]">
        {blocks.map((block, index) => {
          const isLast = index === blocks.length - 1;
          const isSalutation = index === 0;
          const isClosing = index === paragraphs.length + 1;

          return (
            <p
              key={index}
              className={
                isSalutation
                  ? 'mb-5 font-handwriting text-3xl font-medium text-[#2c2520] sm:text-[2.1rem]'
                  : isClosing
                  ? 'mt-8 whitespace-pre-line font-handwriting text-2xl font-medium leading-relaxed text-[#2c2520] sm:text-[1.95rem]'
                  : 'mb-4 font-handwriting text-[1.45rem] leading-[1.65] text-[#222733] sm:text-[1.72rem]'
              }
            >
              {block}
              {isLast && !isComplete && (
                <motion.span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-5 w-[1.5px] bg-[#6e5233] align-middle"
                  animate={{ opacity: [1, 0.12, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
              )}
            </p>
          );
        })}
      </div>

      {/* Quiet bottom corner mark */}
      <div className="mt-7 flex justify-end" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border border-[#785934]/45" />
      </div>
    </article>
  );
}
