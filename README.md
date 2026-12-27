# After the Rain — A Private Note

An intimate, cinema-inspired interactive proposal experience shaped around quiet Indian monsoon evenings, moonlight on glass, distant city lights, jasmine (*mogra*) petals, matte darkroom film prints, a cotton-paper handwritten letter, and a scene-aware crossfading soundtrack engine.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalization

Everything lives in one file: [`src/data/proposalData.js`](./src/data/proposalData.js).

- Names (`herName`, `myName`, `monogram`)
- Opening terrace copy
- Contact sheet memory frames, dates, locations, captions, and photographs (`public/images/`)
- Quiet lantern notes and folded paper chits
- Complete handwritten letter
- Proposal lines, `Yes, always` response, `Not yet` response, and preserved meeting note (*"Meet me at the cafeteria at 6:00 pm tomorrow."*)
- Ending copy and scene-aware audio cues (`public/audio/`)

## Soundtrack Architecture

See [`public/audio/README.md`](./public/audio/README.md) for the complete scene-by-scene musical brief (bansuri flute, close-mic felt piano, chamber strings, soft santoor, and monsoon rain ambience). When audio files are not yet added (`src: null`), the site runs an honest, restrained procedural rain + warm fifth-drone preview with independent Score and Rain volume sliders.
