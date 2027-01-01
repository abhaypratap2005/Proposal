import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import LetterReveal from '../components/LetterReveal.jsx';

export default function LetterScene({
  data,
  herName,
  myName,
  onNext,
  reducedMotion = false,
}) {
  const [letterFinished, setLetterFinished] = useState(reducedMotion);

  const salutation = herName ? `My dearest ${herName},` : data.salutation;
  const signature = myName || data.signature;

  return (
    <section
      aria-label="The Letter"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pb-28 pt-24 sm:px-8 sm:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-8 max-w-xl text-center sm:mb-10"
      >
        <p className="font-handwriting text-xl text-tungsten/90 sm:text-2xl">
          {data.eyebrow}
        </p>
        <h2 className="mt-1 font-serif text-4xl font-light text-jasmine sm:text-5xl">
          {data.title}
        </h2>
        <p className="mt-2 text-xs text-mist sm:text-[13px]">{data.subtitle}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <LetterReveal
          dateLabel={data.dateLabel}
          salutation={salutation}
          paragraphs={data.paragraphs}
          closing={data.closing}
          signature={signature}
          reducedMotion={reducedMotion}
          onComplete={() => setLetterFinished(true)}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: letterFinished ? 1 : 0.65 }}
        transition={{ duration: 0.8 }}
        className="mt-10 flex justify-center"
      >
        <button
          type="button"
          onClick={onNext}
          className="group inline-flex items-center gap-2 rounded-full border border-tungsten/55 bg-tungsten/12 px-7 py-2.5 text-xs tracking-[0.04em] text-jasmine transition-colors duration-300 hover:border-tungsten hover:bg-tungsten/22"
        >
          <span>{data.nextLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-tungsten transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </motion.div>
    </section>
  );
}
