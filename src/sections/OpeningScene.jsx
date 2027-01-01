import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function OpeningScene({ data, herName, onEnter }) {
  const eyebrow = herName ? `${herName}, ${data.eyebrow.toLowerCase()}` : data.eyebrow;

  return (
    <section
      aria-label="Start"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 pb-20 pt-24 text-center sm:px-12"
    >
      {/* Small quiet warm flame/diya light mark — understated, intimate */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-9 flex flex-col items-center"
      >
        <div
          className="h-12 w-12 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 169, 114, 0.55) 0%, rgba(214, 169, 114, 0) 72%)',
          }}
        />
        <motion.span
          animate={{ scaleY: [1, 1.09, 0.97, 1], opacity: [0.85, 1, 0.88, 0.85] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="-mt-7 block h-3.5 w-2 rounded-full bg-gradient-to-t from-tungsten via-jasmine to-jasmine shadow-[0_0_22px_rgba(214,169,114,0.72)]"
        />
        <span className="mt-1.5 h-[2px] w-7 rounded-full bg-tungsten/45" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25 }}
          className="mb-5 font-handwriting text-2xl text-tungsten/90 sm:text-[1.7rem]"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-moon-shadow font-serif text-4xl font-light leading-[1.2] text-jasmine sm:text-5xl lg:text-[3.65rem]"
        >
          {data.lineOne}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-serif text-2xl font-light italic leading-[1.35] text-moonSilver/88 sm:text-3xl"
        >
          {data.lineTwo}
        </motion.p>

        {data.englishHint && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 1.65 }}
            className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-mist/85 sm:text-sm"
          >
            {data.englishHint}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.95 }}
          className="mt-11 flex flex-col items-center gap-3.5"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex items-center gap-2.5 rounded-full border border-tungsten/60 bg-tungsten/14 px-8 py-3.5 font-sans text-sm tracking-[0.04em] text-jasmine transition-all duration-400 hover:border-tungsten hover:bg-tungsten/24 hover:shadow-lamp-warm"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 text-tungsten transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <span className="text-[11px] text-mist/70">{data.audioHint}</span>
        </motion.div>
      </div>
    </section>
  );
}
