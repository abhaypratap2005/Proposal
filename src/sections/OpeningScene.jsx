import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function OpeningScene({ data, herName, onEnter }) {
  const eyebrow = herName ? `For ${herName} · ${data.eyebrow}` : data.eyebrow;

  return (
    <section
      aria-label="The Terrace"
      className="relative flex min-h-[100svh] w-full flex-col justify-end px-6 pb-[17vh] pt-28 sm:px-14 md:px-20 lg:px-28"
    >
      {/* Subtle architectural film-still top hairline */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-6 top-[74px] hidden h-px origin-left bg-moonSilver/10 sm:inset-x-14 md:block"
      />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-[10px] uppercase tracking-[0.34em] text-tungsten/85 sm:text-[11px]"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-moon-shadow font-serif text-4xl font-light leading-[1.12] tracking-[-0.01em] text-jasmine sm:text-6xl lg:text-[4.15rem]"
        >
          {data.lineOne}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-serif text-2xl font-light italic leading-[1.28] text-moonSilver/82 sm:mt-4 sm:text-4xl"
        >
          {data.lineTwo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-start gap-3 sm:mt-12 sm:flex-row sm:items-center sm:gap-7"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex items-center gap-3 border-b border-tungsten/65 pb-2 text-[11px] uppercase tracking-[0.28em] text-jasmine transition-all duration-500 hover:border-jasmine hover:text-tungsten"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-tungsten transition-transform duration-500 group-hover:translate-x-1.5" />
          </button>

          <span className="text-[11px] tracking-[0.12em] text-mist/70">
            {data.audioHint}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
