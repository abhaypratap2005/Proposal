import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EnvironmentCanvas from './components/EnvironmentCanvas.jsx';
import SceneAtmosphere from './components/SceneAtmosphere.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import SceneTransition from './components/SceneTransition.jsx';
import OpeningScene from './sections/OpeningScene.jsx';
import MemoryScene from './sections/MemoryScene.jsx';
import LittleThingsScene from './sections/LittleThingsScene.jsx';
import LetterScene from './sections/LetterScene.jsx';
import ProposalScene from './sections/ProposalScene.jsx';
import EndingScene from './sections/EndingScene.jsx';
import { proposalData } from './data/proposalData.js';
import { useAudio } from './hooks/useAudio.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';

export default function App() {
  const [scene, setScene] = useState(0);
  const [proposalPhase, setProposalPhase] = useState('silence'); // 'silence' | 'bloom' | 'ask'
  const [response, setResponse] = useState(null); // 'yes' | 'notYet' | null
  const [transitioning, setTransitioning] = useState(false);

  const reducedMotion = useReducedMotion();

  // Resolve the active musical cue from the narrative state
  const activeCue = useMemo(() => {
    if (scene === 0) return 'opening';
    if (scene === 1) return 'memories';
    if (scene === 2) return 'littleThings';
    if (scene === 3) return 'letter';
    if (scene === 4) {
      if (response === 'yes') return 'yes';
      if (response === 'notYet') return 'notYet';
      return 'proposal';
    }
    return response === 'notYet' ? 'notYet' : 'yes';
  }, [response, scene]);

  // Choreograph monsoon rain intensity physically across the story
  const rainIntensity = useMemo(() => {
    if (scene === 0) return 0.92; // Steady evening monsoon on the terrace
    if (scene === 1) return 0.42; // Softens into distant mist while looking at prints
    if (scene === 2) return 0.2;  // Quiet hush for jasmine & chits
    if (scene === 3) return 0.48; // Gentle rain against the window while reading
    if (scene === 4) {
      if (response === 'notYet') return 0.36; // Soft gentle return
      if (response === 'yes') return 0.0;     // Skies clear cleanly
      return 0.0;                              // The rain genuinely pauses in stillness
    }
    return response === 'notYet' ? 0.32 : 0.0;
  }, [response, scene]);

  // Mogra (jasmine) petals appear subtly in Act III, bloom in Act V, and drift on Yes
  const petalDensity = useMemo(() => {
    if (scene === 2) return 0.72;
    if (scene === 4 && (proposalPhase === 'bloom' || proposalPhase === 'ask')) return 0.48;
    if (scene === 4 && response === 'yes') return 1.0;
    if (scene === 5 && response !== 'notYet') return 0.85;
    return 0;
  }, [proposalPhase, response, scene]);

  const audio = useAudio({
    cues: proposalData.music.cues,
    rainSrc: proposalData.music.rainSrc,
    activeCue,
    rainIntensity,
    defaultVolume: proposalData.music.defaultVolume,
    defaultRainVolume: proposalData.music.defaultRainVolume,
  });

  useEffect(() => {
    document.title = proposalData.meta.siteTitle;
  }, []);

  const goToScene = useCallback(
    (nextScene, { fade = false } = {}) => {
      if (nextScene === scene) return;
      if (nextScene === 4 && !response) {
        setProposalPhase(reducedMotion ? 'ask' : 'silence');
      }
      if (fade && !reducedMotion) {
        setTransitioning(true);
        window.setTimeout(() => {
          setScene(nextScene);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }, 420);
        window.setTimeout(() => setTransitioning(false), 960);
      } else {
        setScene(nextScene);
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion, response, scene]
  );

  const handleEnter = useCallback(() => {
    if (!audio.isPlaying) {
      audio.play();
    }
    goToScene(1, { fade: true });
  }, [audio, goToScene]);

  const handleAnswerYes = useCallback(() => {
    setResponse('yes');
    audio.playSubtleNote('yes');
  }, [audio]);

  const handleAnswerNotYet = useCallback(() => {
    setResponse('notYet');
  }, []);

  const handleReplay = useCallback(() => {
    setResponse(null);
    setProposalPhase(reducedMotion ? 'ask' : 'silence');
    goToScene(0, { fade: true });
  }, [goToScene, reducedMotion]);

  const chapters = proposalData.meta.chapterLabels;
  const currentChapter = chapters[scene] || chapters[0];
  const isCelebrating = response === 'yes' && scene >= 4;

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-clip bg-abyss text-moonSilver">
      {/* Layered Physical World & Environmental Motion */}
      <SceneAtmosphere
        scene={scene}
        proposalPhase={proposalPhase}
        response={response}
        reducedMotion={reducedMotion}
      />
      <EnvironmentCanvas
        scene={scene}
        rainIntensity={rainIntensity}
        petalDensity={petalDensity}
        celebrating={isCelebrating}
        reducedMotion={reducedMotion}
      />
      <SceneTransition active={transitioning} />

      {/* Minimal Act Marker (top-left, restrained cinema slate) */}
      <AnimatePresence>
        {scene > 0 && (
          <motion.div
            key="act-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed left-5 top-5 z-40 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-moonSilver/72 sm:left-8 sm:top-7"
          >
            <span className="text-tungsten">{currentChapter.code}</span>
            <span className="h-px w-4 bg-moonSilver/22" aria-hidden="true" />
            <span className="hidden sm:inline">{currentChapter.name}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene-Aware Soundtrack Control & Mixer */}
      <MusicPlayer
        isPlaying={audio.isPlaying}
        isPreviewMode={audio.isPreviewMode}
        cueMeta={audio.activeCueMeta}
        scoreVolume={audio.scoreVolume}
        rainVolume={audio.rainVolume}
        onScoreVolumeChange={audio.setScoreVolume}
        onRainVolumeChange={audio.setRainVolume}
        onToggle={audio.toggle}
      />

      {/* Continuous Six-Act Cinema Journey */}
      <main className="relative z-10 min-h-[100svh] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`act-${scene}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {scene === 0 && (
              <OpeningScene
                data={proposalData.opening}
                herName={proposalData.names.herName}
                onEnter={handleEnter}
              />
            )}

            {scene === 1 && (
              <MemoryScene
                data={proposalData.memories}
                onNext={() => goToScene(2, { fade: true })}
                onInteract={audio.playSubtleNote}
                reducedMotion={reducedMotion}
              />
            )}

            {scene === 2 && (
              <LittleThingsScene
                data={proposalData.littleThings}
                onNext={() => goToScene(3, { fade: true })}
                onInteract={audio.playSubtleNote}
              />
            )}

            {scene === 3 && (
              <LetterScene
                data={proposalData.letter}
                herName={proposalData.names.herName}
                myName={proposalData.names.myName}
                onNext={() => goToScene(4, { fade: true })}
                reducedMotion={reducedMotion}
              />
            )}

            {scene === 4 && (
              <ProposalScene
                data={proposalData.proposal}
                herName={proposalData.names.herName}
                phase={proposalPhase}
                onPhaseChange={setProposalPhase}
                response={response}
                onAnswerYes={handleAnswerYes}
                onAnswerNotYet={handleAnswerNotYet}
                onResetAnswer={() => {
                  setResponse(null);
                  setProposalPhase('ask');
                }}
                onContinueToEnding={() => goToScene(5, { fade: true })}
                onRevisitLetter={() => goToScene(3, { fade: true })}
                onRevisitMemories={() => goToScene(1, { fade: true })}
                reducedMotion={reducedMotion}
              />
            )}

            {scene === 5 && (
              <EndingScene
                data={proposalData.ending}
                monogram={proposalData.names.monogram}
                response={response}
                onReplay={handleReplay}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Ultra-minimal Roman-numeral act scrubber (bottom-center) */}
      <AnimatePresence>
        {scene > 0 && (
          <motion.nav
            aria-label="Acts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 text-[10px] tracking-[0.2em] sm:bottom-7 sm:gap-5"
          >
            {chapters.map((chapter) => {
              const isActive = scene === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goToScene(chapter.id, { fade: true })}
                  aria-label={`Act ${chapter.code}: ${chapter.name}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${chapter.code} · ${chapter.name}`}
                  className={`transition-all duration-300 ${
                    isActive
                      ? 'border-b border-tungsten pb-0.5 text-tungsten'
                      : 'text-mist/55 hover:text-moonSilver'
                  }`}
                >
                  {chapter.code}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
