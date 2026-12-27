/**
 * ──────────────────────────────────────────────────────────────
 *  MONSOON & MOONLIGHT — Personalization Configuration
 * ──────────────────────────────────────────────────────────────
 *  Edit this single file to customize every name, photograph,
 *  memory, note, handwritten letter paragraph, proposal line,
 *  ending message, and scene-aware soundtrack cue path.
 *
 *  Assets:
 *  - Place real photographs in `public/images/` and set `image: '/images/01.jpg'`
 *  - Place original/licensed audio stems in `public/audio/` matching `music.cues`.
 *    See `public/audio/README.md` for the complete musical direction brief
 *    (bansuri, felt piano, soft strings, santoor, and rain ambience).
 */

export const proposalData = {
  meta: {
    siteTitle: 'After the Rain — A Private Note',
    chapterLabels: [
      { id: 0, code: 'I', name: 'The Terrace' },
      { id: 1, code: 'II', name: 'Evenings' },
      { id: 2, code: 'III', name: 'Quiet Details' },
      { id: 3, code: 'IV', name: 'The Letter' },
      { id: 4, code: 'V', name: 'The Pause' },
      { id: 5, code: 'VI', name: 'First Light' },
    ],
  },

  names: {
    // Replace with her name (e.g. 'Ananya') — leave empty string for unnamed phrasing
    herName: '',
    // Replace with your name (e.g. 'Abhay')
    myName: '',
    // Short monogram shown in the ending frame
    monogram: 'A · You',
  },

  opening: {
    eyebrow: 'A quiet monsoon night, kept just for you',
    lineOne: 'When the rain softens and the city grows quiet,',
    lineTwo: 'some feelings finally find their voice.',
    ctaLabel: 'Step onto the terrace',
    audioHint: 'Unlocks subtle sound & rain ambience',
  },

  memories: {
    eyebrow: 'Act II — Contact Sheet of Evenings',
    title: 'Moments I still return to',
    subtitle:
      'Replace these frames and captions in proposalData.js with your own photographs and real moments. Open any print to linger on it.',
    nextLabel: 'Fold into the quiet details',
    items: [
      {
        id: 'memory-01',
        frame: '01',
        date: 'Date Placeholder',
        title: 'Where We First Spoke',
        location: 'Place Placeholder',
        caption:
          'Add the memory of your very first real conversation — the sound around you, what made you look twice, or the small detail that stayed.',
        image: null, // e.g. '/images/memory-01.jpg'
        mood: 'rainWindow',
        tilt: -2.1,
      },
      {
        id: 'memory-02',
        frame: '02',
        date: 'Date Placeholder',
        title: 'Late Evening Light',
        location: 'Place Placeholder',
        caption:
          'Write about an evening that stretched quietly past the hour — an unhurried walk, tea turning cool, or words that felt easy.',
        image: null, // e.g. '/images/memory-02.jpg'
        mood: 'cityDusk',
        tilt: 1.6,
      },
      {
        id: 'memory-03',
        frame: '03',
        date: 'Date Placeholder',
        title: 'An Ordinary Afternoon',
        location: 'Place Placeholder',
        caption:
          'Choose a memory nobody else would have photographed — the small ordinary pause that quietly meant everything to you.',
        image: null, // e.g. '/images/memory-03.jpg'
        mood: 'jasmineMist',
        tilt: -1.4,
      },
      {
        id: 'memory-04',
        frame: '04',
        date: 'Date Placeholder',
        title: 'After the Shower',
        location: 'Place Placeholder',
        caption:
          'Describe the moment you caught yourself smiling without realizing it — when her presence simply felt like calm.',
        image: null, // e.g. '/images/memory-04.jpg'
        mood: 'moonTerrace',
        tilt: 2.2,
      },
      {
        id: 'memory-05',
        frame: '05',
        date: 'Date Placeholder',
        title: 'Just Before Tonight',
        location: 'Place Placeholder',
        caption:
          'Capture where this story rests right now — gratitude for what has been, and quiet hope for everything still unwritten.',
        image: null, // e.g. '/images/memory-05.jpg'
        mood: 'warmLamp',
        tilt: -1.1,
      },
    ],
  },

  littleThings: {
    eyebrow: 'Act III — Quiet Details',
    title: 'Things I never said out loud',
    subtitle:
      'Tap each glowing lantern-point on the line below, or unfold the three paper chits tucked underneath.',
    nextLabel: 'Read the letter by the window',
    lanternNotes: [
      {
        id: 'note-01',
        index: '01',
        label: 'A quiet habit',
        note: 'Replace this with one small habit or expression of hers that immediately slows your day down.',
      },
      {
        id: 'note-02',
        index: '02',
        label: 'Something left unsaid',
        note: 'Write about a tiny glance, phrase, or joke that belongs strictly to the two of you.',
      },
      {
        id: 'note-03',
        index: '03',
        label: 'What I noticed',
        note: 'Capture one effortless kindness she does without ever noticing how deeply it stays with you.',
      },
      {
        id: 'note-04',
        index: '04',
        label: 'A familiar sound',
        note: 'Add a song, rain sound, or late-night memory that immediately brings her to mind.',
      },
      {
        id: 'note-05',
        index: '05',
        label: 'What I picture ahead',
        note: 'Share one simple future evening you look forward to — nothing loud, just quiet warmth.',
      },
    ],
    chits: [
      {
        id: 'chit-01',
        number: 'i.',
        title: 'When you arrive',
        message:
          'Note placeholder — write the honest feeling that settles in the moment you know you are going to see her.',
      },
      {
        id: 'chit-02',
        number: 'ii.',
        title: 'A truth I kept folded',
        message:
          'Note placeholder — confess the moment you realized this mattered much more than a passing crush.',
      },
      {
        id: 'chit-03',
        number: 'iii.',
        title: 'What I respect most',
        message:
          'Note placeholder — name the quiet strength or warmth in her character you admire most deeply.',
      },
    ],
  },

  letter: {
    eyebrow: 'Act IV — Moonlight on Paper',
    title: 'A letter written slowly',
    subtitle:
      'Take your time. Pause the ink whenever you like, or unfold the whole sheet at once.',
    dateLabel: 'Late monsoon evening',
    salutation: 'My dearest,',
    paragraphs: [
      'I started writing this on ordinary days, usually when the rain tapped gently against the window and the house had finally gone still. Every short message I drafted felt rushed — far too small for something I wanted to mean properly.',
      'Somehow, you became the quiet thought I returned to at the end of a long day. Not loudly, not all at once, the way films pretend — just steadily, like light warming a room before you realize the lamp is on.',
      'Replace these lines with your own honest words: the moments you genuinely treasure, what she has brought into your life, and why you wanted to ask her with patience instead of haste.',
      'Tonight felt like the right silence to finally hand this page over — folded simply, with nothing borrowed, just the truth.',
    ],
    closing: 'Always warmly,',
    signature: 'Your Name',
    nextLabel: 'Step into the silence',
  },

  proposal: {
    eyebrow: 'Act V — The Pause',
    stillnessLine: 'Listen — even the rain paused.',
    stillnessSub: 'Take one quiet breath.',
    leadLineOne: 'I have no grand speech for tonight.',
    leadLineTwo: 'Only one honest question I wanted to leave with you.',
    question: 'Will you be mine?',
    yesLabel: 'Yes, always',
    notYetLabel: 'Not yet',
    yesResponse: {
      eyebrow: 'The clouds just parted',
      title: 'I knew you love me',
      message:
        'Thank you for turning an ordinary quiet night into something I will remember for the rest of my life.',
      // Preserved verbatim from the original site (secondpage.html)
      meetingNote: 'Meet me at the cafeteria at 6:00 pm tomorrow.',
      continueLabel: 'Stay for first light',
    },
    notYetResponse: {
      eyebrow: 'Always gently',
      title: 'Take all the time you need',
      message:
        'Nothing worth asking deserves to be rushed. Take your space, listen to the rain, and know there is only warmth here — never pressure.',
      stayLabel: 'Revisit the evenings',
      letterLabel: 'Read the letter again',
      reconsiderLabel: 'Ask me again',
      endingLabel: 'Close for tonight',
    },
  },

  ending: {
    yes: {
      eyebrow: 'Act VI — First Light',
      title: 'The morning is going to feel different',
      message:
        'Here is to rain-washed evenings, unhurried conversations, and every quiet chapter waiting just past tonight.',
      // Preserved verbatim from the original site (secondpage.html)
      meetingNote: 'Cafeteria · Tomorrow at 6:00 PM',
      closingLine: 'Kept softly for you — after the rain.',
    },
    notYet: {
      eyebrow: 'Act VI — Until the Next Evening',
      title: 'Thank you for walking through this quietly',
      message:
        'Whenever the time feels right — or if you simply want to read these pages again — this little room will remain open, unhurried and warm.',
      meetingNote: 'No haste, only honesty.',
      closingLine: 'Wishing you gentle rain and restful light.',
    },
    replayLabel: 'Replay from the beginning',
  },

  /**
   * Scene-aware soundtrack configuration.
   * Drop your own original or properly licensed instrumental MP3/OGG stems
   * inside `public/audio/`. See `public/audio/README.md` for musical briefs.
   *
   * Leaving `src: null` activates a restrained procedural ambient preview
   * (soft monsoon rain + warm tanpura-inspired fifth drone) — it does NOT
   * pretend to replace real bansuri, piano, santoor, or orchestral recordings.
   */
  music: {
    defaultVolume: 0.45,
    defaultRainVolume: 0.38,
    rainSrc: null, // e.g. '/audio/rain-ambience.mp3'
    cues: {
      opening: {
        title: 'Terrace After Dusk',
        instruments: 'Distant felt piano · Soft drone',
        src: null, // e.g. '/audio/01-opening.mp3'
      },
      memories: {
        title: 'Frames of Evening',
        instruments: 'Felt piano · Gentle santoor flecks',
        src: null, // e.g. '/audio/02-memories.mp3'
      },
      littleThings: {
        title: 'Jasmine & Unsaid Words',
        instruments: 'Airy bansuri · Chamber strings',
        src: null, // e.g. '/audio/03-little-things.mp3'
      },
      letter: {
        title: 'Moonlight on Paper',
        instruments: 'Close-mic solo felt piano',
        src: null, // e.g. '/audio/04-letter.mp3'
      },
      proposal: {
        title: 'The Quiet Before',
        instruments: 'Suspended strings · Breath of bansuri',
        src: null, // e.g. '/audio/05-proposal.mp3'
      },
      yes: {
        title: 'First Light Together',
        instruments: 'Warm bansuri · Strings · Soft santoor',
        src: null, // e.g. '/audio/06-resolution-yes.mp3'
      },
      notYet: {
        title: 'Patience in the Rain',
        instruments: 'Solo felt piano resolution',
        src: null, // e.g. '/audio/06-resolution-calm.mp3'
      },
    },
  },
};
