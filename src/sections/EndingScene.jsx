import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function EndingScene({ data, monogram, response, onReplay }) {
  const isYes = response !== 'notYet';
  const variant = isYes ? data.yes : data.notYet;

  return (
    <section
      aria-label="First Light"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 pb-28 pt-24 text-center"
    >
      {/* Minimal monogram hairline mark */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex items-center gap-4"
      >
        <span className="h-px w-10 bg-tungsten/40" aria-hidden="true" />
        <span className="font-handwriting text-2xl text-jasmine/90 sm:text-3xl">
          {monogram}
        </span>
        <span className="h-px w-10 bg-tungsten/40" aria-hidden="true" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.25 }}
        className="text-[10px] uppercase tracking-[0.34em] text-tungsten/85"
      >
        {variant.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="text-moon-shadow mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-jasmine sm:text-6xl"
      >
        {variant.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.8 }}
        className="mx-auto mt-6 max-w-lg font-serif text-xl font-light leading-relaxed text-moonSilver/84 sm:text-2xl"
      >
        {variant.message}
      </motion.p>

      {variant.meetingNote && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-8 border-y border-moonSilver/18 px-6 py-2.5 text-[11px] uppercase tracking-[0.26em] text-tungsten"
        >
          {variant.meetingNote}
        </motion.p>
      )}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.35 }}
        className="mt-8 font-handwriting text-2xl text-jasmine/82 sm:text-[1.8rem]"
      >
        {variant.closingLine}
      </motion.p>

      <motion.button
        type="button"
        onClick={onReplay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.55 }}
        className="group mt-12 inline-flex items-center gap-2.5 border-b border-moonSilver/30 pb-1.5 text-[10px] uppercase tracking-[0.26em] text-moonSilver/75 transition-colors hover:border-tungsten hover:text-jasmine"
      >
        <RotateCcw className="h-3 w-3 text-tungsten transition-transform duration-500 group-hover:-rotate-180" />
        <span>{data.replayLabel}</span>
      </motion.button>
    </section>
  );
}
