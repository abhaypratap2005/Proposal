import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import ProposalButtons from '../components/ProposalButtons.jsx';

/**
 * Choreographed cinematic proposal climax:
 * - Phase 1 (`silence`): Rain slows to genuine stillness. Quiet breath.
 * - Phase 2 (`bloom`): Distant horizon warms subtly; jasmine drifts gently.
 * - Phase 3 (`ask`): Unhurried hairline-arch framing + serene question reveal.
 */
export default function ProposalScene({
  data,
  herName,
  phase,
  onPhaseChange,
  response,
  onAnswerYes,
  onAnswerNotYet,
  onResetAnswer,
  onContinueToEnding,
  onRevisitLetter,
  onRevisitMemories,
  reducedMotion = false,
}) {
  useEffect(() => {
    if (response) return undefined;
    if (reducedMotion) {
      onPhaseChange('ask');
      return undefined;
    }

    if (phase === 'silence') {
      const t = window.setTimeout(() => onPhaseChange('bloom'), 2400);
      return () => window.clearTimeout(t);
    }
    if (phase === 'bloom') {
      const t = window.setTimeout(() => onPhaseChange('ask'), 1600);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [onPhaseChange, phase, reducedMotion, response]);

  const questionText = herName
    ? `${herName}, ${data.question.charAt(0).toLowerCase()}${data.question.slice(1)}`
    : data.question;

  return (
    <section
      aria-label="The Pause"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      {/* Subtle arched hairline vignette framing the climax */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: phase === 'ask' || response === 'yes' ? 1 : 0.15,
          scale: phase === 'ask' || response === 'yes' ? 1 : 0.96,
        }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-4 top-20 bottom-20 mx-auto max-w-2xl rounded-t-full border border-tungsten/16 sm:top-24 sm:bottom-24"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-4">
        <AnimatePresence mode="wait">
          {/* Phase 1 — Quiet stillness where the rain stops */}
          {!response && phase === 'silence' && (
            <motion.button
              type="button"
              key="silence"
              onClick={() => onPhaseChange('ask')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="flex flex-col items-center gap-3 focus-visible:outline-offset-8"
            >
              <p className="font-serif text-3xl font-light italic text-jasmine/92 sm:text-5xl">
                {data.stillnessLine}
              </p>
              <span className="mt-2 text-xs text-mist/80">
                {data.stillnessSub}
              </span>
            </motion.button>
          )}

          {/* Phase 2 — Warmth blooming gently */}
          {!response && phase === 'bloom' && (
            <motion.div
              key="bloom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="flex flex-col items-center"
            >
              <p className="font-handwriting text-2xl text-tungsten/90">
                {data.eyebrow}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 h-px w-24 bg-tungsten/55"
              />
            </motion.div>
          )}

          {/* Phase 3 — The Question */}
          {!response && phase === 'ask' && (
            <motion.div
              key="ask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.1 }}
                className="mb-6 font-handwriting text-2xl text-tungsten/90"
              >
                {data.eyebrow}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.28 }}
                className="font-serif text-2xl font-light text-moonSilver/84 sm:text-3xl"
              >
                {data.leadLineOne}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.62 }}
                className="mt-2 font-serif text-2xl font-light italic text-moonSilver/72 sm:text-3xl"
              >
                {data.leadLineTwo}
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.85 }}
                className="my-8 h-px w-16 bg-tungsten/55"
              />

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="text-moon-shadow mb-12 font-serif text-5xl font-light leading-tight tracking-tight text-jasmine sm:text-7xl"
              >
                {questionText}
              </motion.h2>

              <ProposalButtons
                yesLabel={data.yesLabel}
                notYetLabel={data.notYetLabel}
                onYes={onAnswerYes}
                onNotYet={onAnswerNotYet}
              />
            </motion.div>
          )}

          {/* YES Resolution */}
          {response === 'yes' && (
            <motion.div
              key="yes"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-handwriting text-2xl text-tungsten/95">
                {data.yesResponse.eyebrow}
              </p>
              <h2 className="text-moon-shadow mt-2 font-serif text-5xl font-light text-jasmine sm:text-6xl">
                {data.yesResponse.title}
              </h2>
              <p className="mt-5 max-w-lg font-serif text-xl font-light leading-relaxed text-moonSilver/90 sm:text-2xl">
                {data.yesResponse.message}
              </p>

              {data.yesResponse.meetingNote && (
                <p className="mt-8 rounded-full border border-tungsten/40 bg-tungsten/10 px-6 py-2.5 font-serif text-lg italic text-tungsten sm:text-xl">
                  {data.yesResponse.meetingNote}
                </p>
              )}

              <button
                type="button"
                onClick={onContinueToEnding}
                className="group mt-10 inline-flex items-center gap-2 rounded-full border border-tungsten/55 px-7 py-2.5 text-xs tracking-[0.04em] text-jasmine transition-colors hover:border-tungsten hover:bg-tungsten/15"
              >
                <span>{data.yesResponse.continueLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 text-tungsten transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* NOT YET Resolution — warm, patient, never trapping */}
          {response === 'notYet' && (
            <motion.div
              key="notYet"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-handwriting text-2xl text-duskRose/95">
                {data.notYetResponse.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-light text-jasmine sm:text-5xl">
                {data.notYetResponse.title}
              </h2>
              <p className="mt-4 max-w-lg font-serif text-xl font-light leading-relaxed text-moonSilver/82 sm:text-2xl">
                {data.notYetResponse.message}
              </p>

              <div className="mt-10 flex flex-col items-center gap-3.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
                <button
                  type="button"
                  onClick={onResetAnswer}
                  className="inline-flex items-center gap-2 rounded-full border border-tungsten/55 bg-tungsten/12 px-6 py-2.5 text-xs text-jasmine transition-colors hover:border-tungsten"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-tungsten" />
                  {data.notYetResponse.reconsiderLabel}
                </button>
                <button
                  type="button"
                  onClick={onRevisitLetter}
                  className="rounded-full border border-moonSilver/22 px-6 py-2.5 text-xs text-moonSilver/82 transition-colors hover:border-moonSilver/50 hover:text-jasmine"
                >
                  {data.notYetResponse.letterLabel}
                </button>
                <button
                  type="button"
                  onClick={onRevisitMemories}
                  className="rounded-full border border-moonSilver/18 px-6 py-2.5 text-xs text-moonSilver/72 transition-colors hover:border-moonSilver/45 hover:text-jasmine"
                >
                  {data.notYetResponse.stayLabel}
                </button>
              </div>

              <button
                type="button"
                onClick={onContinueToEnding}
                className="mt-7 text-xs text-mist transition-colors hover:text-jasmine"
              >
                {data.notYetResponse.endingLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
