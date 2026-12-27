import { motion } from 'framer-motion';

/**
 * Distinct environmental backdrop for every act of the story:
 * - Act I (Terrace): Layered monsoon clouds, diffused silver moon haze, distant city lights
 * - Act II (Evenings): Quiet darkroom slate wash
 * - Act III (Quiet Details): Intimate moonlit air + soft corner jasmine branch silhouette
 * - Act IV (The Letter): Arched window mullions + diagonal moonlight shaft + warm bedside lamp
 * - Act V (The Pause): Clouds parting + gentle warm horizon bloom
 * - Act VI (First Light): Soft pre-dawn horizon over distant sleeping skyline
 */
const CITY_WINDOWS = [
  { x: 6, y: 84, w: 3, h: 4, d: 0 },
  { x: 11, y: 81, w: 2, h: 3, d: 1.2 },
  { x: 16, y: 86, w: 3, h: 3, d: 0.7 },
  { x: 24, y: 78, w: 2, h: 4, d: 2.1 },
  { x: 29, y: 83, w: 3, h: 3, d: 0.4 },
  { x: 38, y: 87, w: 2, h: 3, d: 1.6 },
  { x: 44, y: 80, w: 2, h: 4, d: 2.6 },
  { x: 56, y: 84, w: 3, h: 3, d: 0.9 },
  { x: 62, y: 79, w: 2, h: 4, d: 1.9 },
  { x: 69, y: 86, w: 3, h: 3, d: 0.2 },
  { x: 75, y: 81, w: 2, h: 3, d: 2.3 },
  { x: 82, y: 77, w: 3, h: 4, d: 1.1 },
  { x: 88, y: 85, w: 2, h: 3, d: 0.6 },
  { x: 93, y: 82, w: 3, h: 3, d: 1.8 },
];

export default function SceneAtmosphere({
  scene = 0,
  proposalPhase = 'silence',
  response = null,
  reducedMotion = false,
}) {
  const isWarmEnding = scene === 5 && response !== 'notYet';
  const isProposalWarm = scene === 4 && (proposalPhase === 'bloom' || proposalPhase === 'ask' || response === 'yes');

  const baseGradient =
    isWarmEnding
      ? 'linear-gradient(180deg, #0b1120 0%, #192238 44%, #3d3545 78%, #6d534a 100%)'
      : scene === 4 && response === 'yes'
      ? 'linear-gradient(180deg, #0a1020 0%, #161e34 46%, #2e293d 84%, #453636 100%)'
      : scene === 3
      ? 'linear-gradient(180deg, #080c15 0%, #0f1625 56%, #181c28 100%)'
      : scene === 1
      ? 'linear-gradient(180deg, #080d17 0%, #111827 60%, #141c2c 100%)'
      : 'linear-gradient(180deg, #070b14 0%, #0e1627 52%, #192338 86%, #0b101b 100%)';

  const showCitySkyline = scene === 0 || scene === 5;
  const showMoonHaze = scene === 0 || scene === 4 || scene === 5;
  const showWindowLight = scene === 3;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {/* Base sky tone crossfade */}
      <motion.div
        animate={{ background: baseGradient }}
        transition={{ duration: reducedMotion ? 0.3 : 1.8, ease: 'easeInOut' }}
        className="absolute inset-0"
      />

      {/* Diffused misty moonlight behind clouds */}
      <motion.div
        animate={{
          opacity: showMoonHaze ? (isWarmEnding ? 0.55 : scene === 4 ? 0.72 : 0.9) : 0.18,
          y: scene === 5 ? 36 : scene === 4 ? 10 : 0,
        }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[8%] h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-[110px] sm:h-[540px] sm:w-[540px]"
        style={{
          background:
            isWarmEnding || (scene === 4 && response === 'yes')
              ? 'radial-gradient(circle, rgba(235, 206, 174, 0.28) 0%, rgba(198, 178, 200, 0.14) 45%, transparent 72%)'
              : 'radial-gradient(circle, rgba(232, 236, 244, 0.22) 0%, rgba(135, 151, 172, 0.1) 48%, transparent 72%)',
        }}
      />

      {/* Layered slow drifting monsoon clouds */}
      <motion.div
        animate={
          reducedMotion
            ? { opacity: scene === 4 && response === 'yes' ? 0.16 : 0.42 }
            : {
                x: ['-3%', '3%', '-3%'],
                opacity: scene === 4 && response === 'yes' ? 0.16 : isWarmEnding ? 0.28 : 0.46,
              }
        }
        transition={{
          x: { duration: 36, repeat: Infinity, ease: 'easeInOut' },
          opacity: { duration: 1.8 },
        }}
        className="absolute -left-[10%] top-[6%] h-[36vh] w-[120%] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(ellipse 45% 55% at 28% 50%, rgba(36, 48, 72, 0.72), transparent 72%), radial-gradient(ellipse 50% 60% at 74% 48%, rgba(28, 37, 58, 0.78), transparent 72%)',
        }}
      />

      {/* Subtle warm horizon bloom during Act V bloom & YES / Ending */}
      <motion.div
        animate={{
          opacity: isWarmEnding ? 0.92 : isProposalWarm ? (response === 'yes' ? 0.85 : 0.45) : scene === 3 ? 0.26 : 0.08,
        }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        className="absolute inset-x-0 bottom-0 h-[44vh]"
        style={{
          background:
            'radial-gradient(ellipse 72% 88% at 50% 108%, rgba(214, 169, 114, 0.32) 0%, rgba(185, 138, 84, 0.14) 38%, transparent 74%)',
        }}
      />

      {/* Act IV — Arched window mullion shadow & diagonal moonlight shaft */}
      <motion.div
        animate={{ opacity: showWindowLight ? 1 : 0 }}
        transition={{ duration: 1.3 }}
        className="absolute inset-0"
      >
        <div className="moon-shaft absolute -left-[12%] -top-[10%] h-[130%] w-[58%] rotate-[6deg]" />
        <div
          className="absolute right-[8%] top-[14%] h-[360px] w-[360px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 169, 114, 0.22) 0%, transparent 70%)',
          }}
        />
        {/* Subtle jharokha-inspired minimal window arch silhouette */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
        >
          <path
            d="M0 0 H1200 V720 H0 Z M360 720 V300 C360 190 480 120 600 70 C720 120 840 190 840 300 V720 Z"
            fill="#05080f"
            fillRule="evenodd"
          />
          <line x1="600" y1="70" x2="600" y2="720" stroke="#05080f" strokeWidth="6" />
          <line x1="360" y1="420" x2="840" y2="420" stroke="#05080f" strokeWidth="5" />
        </svg>
      </motion.div>

      {/* Distant sleepy city skyline & warm tungsten bokeh lights (Act I & Act VI) */}
      <motion.div
        animate={{ opacity: showCitySkyline ? 1 : 0, y: showCitySkyline ? 0 : 28 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-x-0 bottom-0 h-[30vh] min-h-[160px]"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Distant horizon hills / apartment rooftops */}
          <path
            d="M0 100 V78 H4 V74 H8 V80 H13 V70 H19 V82 H22 V66 H28 V77 H33 V73 H39 V81 H43 V68 H48 V79 H54 V75 H59 V69 H65 V78 H71 V72 H77 V80 H81 V65 H87 V76 H92 V71 H97 V79 H100 V100 Z"
            fill="#070b14"
            opacity="0.88"
          />
          {/* Foreground parapet terrace railing line */}
          <rect x="0" y="94" width="100" height="6" fill="#05080f" />
          <line x1="0" y1="91" x2="100" y2="91" stroke="rgba(232,236,244,0.08)" strokeWidth="0.25" />

          {/* Tiny distant warm tungsten windows */}
          {CITY_WINDOWS.map((win, idx) => (
            <motion.rect
              key={idx}
              x={win.x}
              y={win.y}
              width={win.w * 0.28}
              height={win.h * 0.36}
              rx="0.2"
              fill={idx % 3 === 0 ? '#D6A972' : '#EBC9A0'}
              animate={
                reducedMotion
                  ? { opacity: 0.4 }
                  : { opacity: [0.18, 0.62, 0.28, 0.55, 0.18] }
              }
              transition={{
                duration: 6 + (idx % 5) * 1.4,
                delay: win.d,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Soft lens vignette & 35mm cinema grain */}
      <div className="cinema-vignette absolute inset-0" />
      <div className="cinema-grain absolute inset-0" />
    </div>
  );
}
