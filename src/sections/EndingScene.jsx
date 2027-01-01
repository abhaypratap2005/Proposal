import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function EndingScene({ data, monogram, response, onReplay }) {
  const isYes = response !== 'notYet';
  const variant = isYes ? data.yes : data.notYet;

  return (
    <section
      aria-label="Tomorrow"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 pb-28 pt-24 text-center"
    >
      {/* Simple warm monogram with tiny brass dot accents */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 flex items-center gap-3.5"
      >
        <span className="h-1 w-1 rounded-full bg-tungsten/65" aria-hidden="true" />
        <span className="h-px w-8 bg-tungsten/40" aria-hidden="true" />
        <span className="font-handwriting text-3xl text-jasmine/92">
          {monogram}
        </span>
        <span className="h-px w-8 bg-tungsten/40" aria-hidden="true" />
        <span className="h-1 w-1 rounded-full bg-tungsten/65" aria-hidden="true" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-handwriting text-2xl text-tungsten/90"
      >
        {variant.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="text-moon-shadow mt-2 max-w-2xl font-serif text-4xl font-light leading-tight text-jasmine sm:text-6xl"
      >
        {variant.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.7 }}
        className="mx-auto mt-5 max-w-lg font-serif text-xl font-light leading-relaxed text-moonSilver/86 sm:text-2xl"
      >
        {variant.message}
      </motion.p>

      {variant.meetingNote && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mt-8 rounded-full border border-tungsten/38 bg-tungsten/10 px-6 py-2.5 text-xs tracking-[0.06em] text-tungsten sm:text-sm"
        >
          {variant.meetingNote}
        </motion.p>
      )}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.25 }}
        className="mt-8 font-handwriting text-2xl text-jasmine/86 sm:text-[1.8rem]"
      >
        {variant.closingLine}
      </motion.p>

      <motion.button
        type="button"
        onClick={onReplay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.45 }}
        className="group mt-11 inline-flex items-center gap-2 rounded-full border border-moonSilver/22 px-7 py-2.5 text-xs text-moonSilver/78 transition-colors hover:border-tungsten/60 hover:text-jasmine"
      >
        <RotateCcw className="h-3.5 w-3.5 text-tungsten transition-transform duration-500 group-hover:-rotate-180" />
        <span>{data.replayLabel}</span>
      </motion.button>
    </section>
  );
}
