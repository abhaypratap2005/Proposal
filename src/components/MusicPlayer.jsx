import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloudRain, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({
  isPlaying,
  isPreviewMode,
  cueMeta,
  scoreVolume,
  rainVolume,
  onScoreVolumeChange,
  onRainVolumeChange,
  onToggle,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 top-4 z-40 flex flex-col items-end sm:right-8 sm:top-6">
      <div className="slate-panel flex items-center rounded-full p-1 text-moonSilver/85">
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
          aria-pressed={isPlaying}
          className="flex items-center gap-2.5 rounded-full px-3 py-1.5 transition-colors hover:text-moonSilver"
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5 text-tungsten" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-mist" />
          )}
          <span className="hidden text-[10px] uppercase tracking-[0.22em] sm:inline">
            {isPlaying ? cueMeta?.title || 'Sound On' : 'Muted'}
          </span>
        </button>

        <span className="h-3.5 w-px bg-moonSilver/12" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open sound mixer"
          aria-expanded={open}
          className="rounded-full p-2 text-mist transition-colors hover:text-moonSilver"
        >
          <SlidersHorizontal className="h-3 w-3" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="slate-panel mt-2.5 w-64 rounded-2xl p-4 text-left"
          >
            <p className="text-[10px] uppercase tracking-[0.24em] text-tungsten/90">
              {cueMeta?.title || 'Ambient Score'}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-mist">
              {cueMeta?.instruments}
            </p>

            <div className="mt-4 space-y-3.5">
              <label className="block">
                <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-moonSilver/75">
                  <span>Score</span>
                  <span>{Math.round(scoreVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  value={scoreVolume}
                  onChange={(e) => onScoreVolumeChange(parseFloat(e.target.value))}
                  className="cinema-slider w-full"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-moonSilver/75">
                  <span className="flex items-center gap-1.5">
                    <CloudRain className="h-3 w-3 text-mist" />
                    Monsoon Rain
                  </span>
                  <span>{Math.round(rainVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  value={rainVolume}
                  onChange={(e) => onRainVolumeChange(parseFloat(e.target.value))}
                  className="cinema-slider w-full"
                />
              </label>
            </div>

            {isPreviewMode && (
              <p className="mt-4 border-t border-moonSilver/10 pt-3 text-[10px] leading-relaxed text-mist/85">
                Playing minimal rain &amp; drone preview. Add composed bansuri/piano cues in{' '}
                <code className="text-moonSilver/80">public/audio/</code> for the full score.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
