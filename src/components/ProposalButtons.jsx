import { motion } from 'framer-motion';

export default function ProposalButtons({ yesLabel, notYetLabel, onYes, onNotYet }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-5"
    >
      <button
        type="button"
        onClick={onYes}
        className="w-full min-w-[184px] rounded-full border border-tungsten/70 bg-tungsten/18 px-8 py-3.5 font-sans text-sm tracking-[0.04em] text-jasmine transition-all duration-400 hover:border-tungsten hover:bg-tungsten/30 hover:shadow-lamp-warm sm:w-auto"
      >
        {yesLabel}
      </button>

      <button
        type="button"
        onClick={onNotYet}
        className="w-full min-w-[164px] rounded-full border border-moonSilver/20 bg-transparent px-8 py-3.5 font-sans text-sm tracking-[0.04em] text-moonSilver/72 transition-all duration-400 hover:border-moonSilver/45 hover:text-jasmine sm:w-auto"
      >
        {notYetLabel}
      </button>
    </motion.div>
  );
}
