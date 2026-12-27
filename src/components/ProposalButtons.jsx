import { motion } from 'framer-motion';

export default function ProposalButtons({ yesLabel, notYetLabel, onYes, onNotYet }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8"
    >
      <button
        type="button"
        onClick={onYes}
        className="w-full min-w-[196px] border border-tungsten/65 bg-tungsten/14 px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] text-jasmine transition-all duration-500 hover:border-tungsten hover:bg-tungsten/24 hover:shadow-lamp-warm sm:w-auto"
      >
        {yesLabel}
      </button>

      <button
        type="button"
        onClick={onNotYet}
        className="w-full min-w-[172px] border border-moonSilver/18 bg-transparent px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] text-moonSilver/65 transition-all duration-500 hover:border-moonSilver/45 hover:text-moonSilver sm:w-auto"
      >
        {notYetLabel}
      </button>
    </motion.div>
  );
}
