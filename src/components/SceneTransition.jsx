import { AnimatePresence, motion } from 'framer-motion';

/**
 * Quiet cinema reel fade-through-darkness transition between major acts.
 */
export default function SceneTransition({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-abyss"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.92, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </AnimatePresence>
  );
}
