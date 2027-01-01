/**
 * ──────────────────────────────────────────────────────────────
 *  DIL KI BAAT — Simple Personalization File
 * ──────────────────────────────────────────────────────────────
 *  You can change every name, photo, note, letter line, and
 *  meeting plan right here. No need to touch any other file.
 *
 *  Photos: put them in `public/images/` and write `image: '/images/01.jpg'`
 *  Music:  put your song/instrumental in `public/audio/` and set `src`
 *          in `music.cues`. See `public/audio/README.md` for details.
 */

export const proposalData = {
  meta: {
    siteTitle: 'Chhoti Si Baat — Just For You',
    chapterLabels: [
      { id: 0, code: '01', name: 'Start' },
      { id: 1, code: '02', name: 'Memories' },
      { id: 2, code: '03', name: 'Little Things' },
      { id: 3, code: '04', name: 'A Note' },
      { id: 4, code: '05', name: 'One Question' },
      { id: 5, code: '06', name: 'Tomorrow' },
    ],
  },

  names: {
    // Write her name here (for example: 'Ananya')
    herName: '',
    // Write your name here (for example: 'Abhay')
    myName: '',
    // Short line shown at the end
    monogram: 'Me & You',
  },

  opening: {
    eyebrow: 'Bas ek chhoti si baat hai',
    lineOne: 'Barish ke baad jab sab shaant ho jaata hai,',
    lineTwo: 'tab kuch baatein bina soche dil se nikal aati hain.',
    englishHint: 'When the evening finally slows down, some feelings are easy to say.',
    ctaLabel: 'Chalo, dekhte hain',
    audioHint: 'Soft rain & music will start gently when you click',
  },

  memories: {
    eyebrow: '02 · Kuch Yaadein',
    title: 'Moments that stayed with me',
    subtitle:
      'Replace these photos and lines with your real memories inside proposalData.js. Tap any photo to read it.',
    nextLabel: 'Next — the little things',
    items: [
      {
        id: 'memory-01',
        frame: '01',
        date: 'Date here',
        title: 'The First Time We Talked',
        location: 'Place here',
        caption:
          'Write about the first time you properly spoke — the small thing that made you remember her even after going home.',
        image: null, // e.g. '/images/memory-01.jpg'
        mood: 'rainWindow',
        tilt: -1.6,
      },
      {
        id: 'memory-02',
        frame: '02',
        date: 'Date here',
        title: 'One Evening We Forgot Time',
        location: 'Place here',
        caption:
          'Add a memory where talking just felt easy — maybe chai, a walk, or sitting somewhere without looking at the phone.',
        image: null, // e.g. '/images/memory-02.jpg'
        mood: 'cityDusk',
        tilt: 1.4,
      },
      {
        id: 'memory-03',
        frame: '03',
        date: 'Date here',
        title: 'A Simple, Good Day',
        location: 'Place here',
        caption:
          'Put one ordinary day here that nobody else noticed — but it quietly became your favorite.',
        image: null, // e.g. '/images/memory-03.jpg'
        mood: 'jasmineMist',
        tilt: -1.2,
      },
      {
        id: 'memory-04',
        frame: '04',
        date: 'Date here',
        title: 'That Calm Feeling',
        location: 'Place here',
        caption:
          'Write about the moment you realized being around her just feels like sukoon — peaceful and simple.',
        image: null, // e.g. '/images/memory-04.jpg'
        mood: 'moonTerrace',
        tilt: 1.8,
      },
      {
        id: 'memory-05',
        frame: '05',
        date: 'Date here',
        title: 'Right Before Today',
        location: 'Place here',
        caption:
          'Write what you feel today — grateful for the time so far, and hopeful for what comes next.',
        image: null, // e.g. '/images/memory-05.jpg'
        mood: 'warmLamp',
        tilt: -0.9,
      },
    ],
  },

  littleThings: {
    eyebrow: '03 · Chhoti Chhoti Baatein',
    title: 'Small things I never said',
    subtitle:
      'Tap the small glowing lights below, or open the three folded chits kept underneath.',
    nextLabel: 'Read my letter',
    lanternNotes: [
      {
        id: 'note-01',
        index: '1',
        label: 'Your way',
        note: 'Write one tiny habit of hers that always makes your mood lighter without her even trying.',
      },
      {
        id: 'note-02',
        index: '2',
        label: 'Only we know',
        note: 'Add a small joke, word, or look that makes both of you smile immediately.',
      },
      {
        id: 'note-03',
        index: '3',
        label: 'What I noticed',
        note: 'Mention one kind thing she does quietly that you really respect.',
      },
      {
        id: 'note-04',
        index: '4',
        label: 'Reminds me of you',
        note: 'Add a song, evening rain, or small place that always brings her to mind.',
      },
      {
        id: 'note-05',
        index: '5',
        label: 'What I look forward to',
        note: 'Write one simple plan you dream about — nothing big, just spending calm time together.',
      },
    ],
    chits: [
      {
        id: 'chit-01',
        number: '1',
        title: 'When you smile',
        message:
          'Write one simple line here about what happens to your day when she smiles.',
      },
      {
        id: 'chit-02',
        number: '2',
        title: 'Something I kept quiet',
        message:
          'Write a sweet moment you noticed earlier than she ever guessed.',
      },
      {
        id: 'chit-03',
        number: '3',
        title: 'What I like most',
        message:
          'Write the one quality in her heart that makes her genuinely special to you.',
      },
    ],
  },

  letter: {
    eyebrow: '04 · Dil Ki Baat',
    title: 'A simple note for you',
    subtitle: 'Read it slowly. You can pause anytime, or open the whole page.',
    dateLabel: 'Written one quiet evening',
    salutation: 'Hey,',
    paragraphs: [
      'I tried typing this as a normal message so many times, and deleted it every time. A quick text felt too plain for something I actually mean.',
      'Somewhere between normal days and small talks, you became the person I wanted to tell everything to first. Even boring days feel lighter when you are around. There is a simple sukoon in knowing you are there.',
      'You can replace these lines with your own real words — whatever is honestly in your heart, without trying to sound fancy or poetic.',
      'So I made this quiet little page instead of rushing it in a chat — just to ask you one simple thing properly.',
    ],
    closing: 'Always yours,',
    signature: 'Your Name',
    nextLabel: 'One last thing',
  },

  proposal: {
    eyebrow: '05 · One Simple Question',
    stillnessLine: 'Bas ek minute ruk jaao…',
    stillnessSub: 'Even the rain got quiet for this.',
    leadLineOne: 'I do not know how to make big filmy speeches.',
    leadLineTwo: 'Bas itna pata hai — with you, everything feels right.',
    question: 'Will you be mine?',
    yesLabel: 'Yes, I will',
    notYetLabel: 'Not yet',
    yesResponse: {
      eyebrow: 'Dil khush ho gaya',
      title: 'I knew you love me',
      message:
        'Thank you for saying yes. You just made this very simple evening my favorite memory.',
      // Preserved from your original website (secondpage.html)
      meetingNote: 'Meet me at the cafeteria at 6:00 pm tomorrow.',
      continueLabel: 'See the last note',
    },
    notYetResponse: {
      eyebrow: 'Bilkul koi jaldi nahi',
      title: 'Take all the time you need',
      message:
        'Really, no pressure at all. Good things never need to be rushed. Stay as long as you want — I just wanted to be honest with you.',
      stayLabel: 'Look at the photos',
      letterLabel: 'Read the note again',
      reconsiderLabel: 'Ask me again',
      endingLabel: 'Close for now',
    },
  },

  ending: {
    yes: {
      eyebrow: '06 · Kal Milte Hain',
      title: 'See you tomorrow evening',
      message:
        'Nothing grand, nothing complicated — just two cups of warmth, easy laughs, and a really good beginning.',
      // Preserved from your original website (secondpage.html)
      meetingNote: 'Cafeteria · Tomorrow at 6:00 PM',
      closingLine: 'Made with a lot of warmth, just for you.',
    },
    notYet: {
      eyebrow: '06 · Jab Bhi Mann Ho',
      title: 'Thank you for reading all of this',
      message:
        'Whenever you feel ready — tomorrow, later, or whenever it feels right — this little page will still be here, warm and waiting.',
      meetingNote: 'No rush. Always respect.',
      closingLine: 'Take care, and keep smiling.',
    },
    replayLabel: 'Start from the beginning',
  },

  /**
   * Scene-aware music setup.
   * Drop your own instrumental MP3/OGG files inside `public/audio/`.
   * See `public/audio/README.md` for suggestions (soft bansuri, felt piano,
   * gentle strings, light santoor, evening rain).
   */
  music: {
    defaultVolume: 0.45,
    defaultRainVolume: 0.36,
    rainSrc: null,
    cues: {
      opening: {
        title: 'Shaam & Barish',
        instruments: 'Soft piano · Evening rain',
        src: null,
      },
      memories: {
        title: 'Purani Yaadein',
        instruments: 'Warm piano · Light santoor',
        src: null,
      },
      littleThings: {
        title: 'Chhoti Baatein',
        instruments: 'Gentle bansuri · Soft strings',
        src: null,
      },
      letter: {
        title: 'Dil Ki Baat',
        instruments: 'Quiet solo piano',
        src: null,
      },
      proposal: {
        title: 'Bas Ek Pal',
        instruments: 'Soft held strings · Quiet breath',
        src: null,
      },
      yes: {
        title: 'Kal Milte Hain',
        instruments: 'Warm bansuri · Strings · Santoor',
        src: null,
      },
      notYet: {
        title: 'Sukoon',
        instruments: 'Gentle calm piano',
        src: null,
      },
    },
  },
};
