# Soundtrack Architecture & Musical Brief

This website uses a **scene-aware crossfading audio engine** (`src/hooks/useAudio.js`) with an independent **monsoon rain ambience layer**.

Because no original audio recordings were included in the repository, the default configuration (`src: null` in `src/data/proposalData.js`) runs an honest, restrained **procedural ambient preview** (filtered rain noise + soft low tanpura-like fifth drone). To elevate the experience to cinema quality, drop original or properly licensed instrumental tracks into this folder (`public/audio/`) and reference them in `src/data/proposalData.js`.

## Recommended Sonic Identity

- **Mood**: Late-evening Indian romantic cinema — intimate, restrained, spacious (think A. R. Rahman / Ilaiyaraaja quiet acoustic interludes, *never* loud Bollywood percussion or corporate royalty-free piano).
- **Suggested Scale / Raga Influence**: *Raag Yaman* (warm, nocturnal evening longing) moving softly toward *Raag Bhimpalasi* or warm major-7th open voicings for the ending.
- **Core Palette**: Close-mic felt piano, breathy wooden *bansuri* flute, muted chamber strings, occasional delicate *santoor* harmonics, natural stereo monsoon rain on glass.

## Track / Cue Map

| Cue Key | File Path | Scene | Suggested Instruments | Feel & Loop Guidance |
| --- | --- | --- | --- | --- |
| `rainSrc` | `/audio/rain-ambience.mp3` | All scenes (ducks silently during Proposal pause) | Soft rain on windowpane, distant soft breeze | 2–3 min seamless loop, no harsh thunder |
| `opening` | `/audio/01-opening.mp3` | Act I — The Terrace | Distant felt piano notes, warm low drone | 58–66 BPM, curious, wide reverb, sparse |
| `memories` | `/audio/02-memories.mp3` | Act II — Contact Sheet | Felt piano arpeggios, sparse santoor flecks | Warm nostalgia, gentle forward pulse, loopable |
| `littleThings` | `/audio/03-little-things.mp3` | Act III — Quiet Details | Airy bansuri whispers, soft pizzicato/strings | Intimate, playful stillness, delicate dynamics |
| `letter` | `/audio/04-letter.mp3` | Act IV — The Letter | Close-mic solo felt piano (felt damper audible) | Rubato, unhurried, deeply personal, no melody clash |
| `proposal` | `/audio/05-proposal.mp3` | Act V — The Pause | Held low strings, single breathy bansuri swell | Quiet anticipation, fades comfortably to low sustain |
| `yes` | `/audio/06-resolution-yes.mp3` | Act V (YES) & Act VI | Expressive bansuri melody, warm strings, gentle santoor bloom | Emotional release, luminous without bombast |
| `notYet` | `/audio/06-resolution-calm.mp3` | Act V (NOT YET) & Act VI | Single felt piano voicing fading slowly | Respectful, tender, unhurried calm |

## Export Guidelines

- Format: **MP3 (192–256 kbps)** or **OGG** for lightweight fast web loading.
- Loudness: Normalize cues roughly to **-16 LUFS** so equal-power scene crossfades stay balanced without jarring volume jumps.
- Never include copyrighted commercial songs unless properly licensed.
