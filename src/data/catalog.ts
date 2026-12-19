import { ReleaseItem, ShowEvent, SoundPack } from '../types';

export const HERO_LANDING_IMAGE = '/assets/optimized/hero-landing.webp';
export const ARTIST_PORTRAIT_IMAGE = '/assets/optimized/artist-portrait.webp';
export const HERO_STUDIO_IMAGE = '/assets/optimized/hero-studio.webp';
export const PRELOAD_IMAGES: string[] = [
  HERO_LANDING_IMAGE,
  ARTIST_PORTRAIT_IMAGE,
  HERO_STUDIO_IMAGE,
];
export const VOL4_COVER = '/src/assets/images/sound_pack_vol4_1797617591138.jpg';
export const VOL3_COVER = '/src/assets/images/sound_pack_vol3_1797617590038.jpg';
export const VOL2_COVER = '/src/assets/images/sound_pack_vol2_1797617591356.jpg';

export const UPCOMING_SHOWS: ShowEvent[] = [];

export const ARTIST_BIO_PARAGRAPHS: string[] = [
  'Bibhu Beats is an independent music production brand focused on creating distinctive sounds and delivering quality music production.',
  'Specializing in Hip-Hop, Trap, Drill, R&B and Lo-Fi, I bring ideas to life through creative beatmaking, sound design and production.',
  'Inspired by the sounds and creativity of KSHMR and Sez On The Beat, my goal is to develop a unique sonic identity with every production.',
];

export const ARTIST_BIO_SHORT = ARTIST_BIO_PARAGRAPHS.join('\n\n');

export const CAREER_MILESTONES = [
  { year: '2021', title: 'First Beat Releases', detail: 'Began crafting original instrumentals fusing rhythmic percussion with atmospheric melodies.' },
  { year: '2022', title: 'YouTube Studio Launch', detail: 'Started sharing beats, studio sessions, and visualizers directly with listeners on YouTube.' },
  { year: '2023', title: 'Streaming Debut on Spotify', detail: 'Expanded catalog across Spotify and streaming platforms with signature melodic singles.' },
  { year: '2025', title: 'Sound Pack Library', detail: 'Curated studio-ready drum kits, melodic loops, and atmospheric FX for fellow producers.' },
  { year: '2026', title: 'BI₿HU BEATS Showcase', detail: 'Launching the official home for new music, production packs, visuals, and custom cover art.' },
];

export const SOUND_PACKS: SoundPack[] = [
  {
    id: 'vol-5',
    title: 'SOUNDS OF BI₿HU BEATS VOL.5',
    shortTitle: 'VOL.5',
    subtitle: 'NEW EDITION',
    year: '2025',
    variant: 'arch-emerald',
    samples: '3,400+ Samples',
    size: '4.8 GB',
    bpmRange: '90–150 BPM',
    scale: 'phrygian',
    description:
      'The newest evolution of the BI₿HU BEATS sound library, featuring freshly recorded melodic woodwinds, punchy festival drums, vocal chops, and analog synth loops.',
    highlights: ['Live Flute & String Phrases', 'Orchestral Brass & Risers', 'Festival Kicks & Layered Claps', 'Vocoder & Choir Chants'],
  },
  {
    id: 'vol-4',
    title: 'SOUNDS OF BI₿HU BEATS VOL.4',
    shortTitle: 'VOL.4',
    subtitle: 'COMPLETE EDITION',
    year: '2023',
    image: VOL4_COVER,
    samples: '3,850+ Samples',
    size: '5.1 GB',
    bpmRange: '85–155 BPM',
    scale: 'harmonic',
    description:
      'Over 3,800 meticulously crafted sounds built for scoring, pop, hip-hop, and electronic music production.',
    highlights: ['World Percussion Ensembles', 'Full Acoustic Drum Kits', 'Atmospheric Foley & Textures', 'Guitar & Harp Loops'],
  },
  {
    id: 'vol-3',
    title: 'SOUNDS OF BI₿HU BEATS VOL.3',
    shortTitle: 'VOL.3',
    subtitle: 'STUDIO EDITION',
    year: '2018',
    image: VOL3_COVER,
    samples: '3,100+ Samples',
    size: '3.6 GB',
    bpmRange: '95–145 BPM',
    scale: 'minor',
    description:
      'Packed with punchy drums, expressive vocals, traditional instruments, and signature cinematic transitions.',
    highlights: ['Signature Impact & Sweep FX', 'Dialogue & Crowd Chants', 'Key-Labeled Bass One-Shots', 'Tabla & Dhol Loops'],
  },
  {
    id: 'vol-2',
    title: 'SOUNDS OF BI₿HU BEATS VOL.2',
    shortTitle: 'VOL.2',
    subtitle: 'STUDIO EDITION',
    year: '2016',
    image: VOL2_COVER,
    samples: '1,900+ Samples',
    size: '2.4 GB',
    bpmRange: '100–140 BPM',
    scale: 'phrygian',
    description:
      'Expanding the BI₿HU BEATS personal archive of orchestral hits, vocal shouts, exotic string melodies, and big-room percussion.',
    highlights: ['Gold-Standard Drop Fills', 'Acoustic String Runs', 'Vocal Shouts & Phrases', 'Punchy Sub & 808 Kicks'],
  },
  {
    id: 'vol-1',
    title: 'SOUNDS OF BI₿HU BEATS VOL.1',
    shortTitle: 'VOL.1',
    subtitle: 'LEGACY ARCHIVE',
    year: '2015',
    variant: 'arch-ivory',
    samples: '1,250+ Samples',
    size: '1.6 GB',
    bpmRange: '110–138 BPM',
    scale: 'dorian',
    description:
      'Where it all started. The original vault of timeless claps, risers, exotic loops, and synth presets.',
    highlights: ['Classic Mainstage Kicks', 'Signature Snare Rolls', 'Eastern Plucked Melodies', 'Analog Lead One-Shots'],
  },
];

export const EXTRA_DHARMA_PACKS = [
  { name: 'BI₿HU BEATS Essentials Kick & Bass', category: 'Plugins & One-Shots', count: '240 Presets', format: 'WAV / VST' },
  { name: 'BI₿HU Studio: Acoustic Sessions', category: 'Live Recordings', count: '680 Loops', format: '24-Bit WAV' },
  { name: 'BI₿HU Studio: Cinematic Tension', category: 'Film & Trailer FX', count: '520 Sounds', format: '24-Bit WAV' },
  { name: 'Acoustic World Strings Collection', category: 'Orchestral Stems', count: '410 Stems', format: '24-Bit WAV' },
  { name: 'Vocal Chants & Mantras Vol. 2', category: 'Vocal Library', count: '390 Dry/Wet', format: '24-Bit WAV' },
  { name: 'Festival Drum Fills & Transitions', category: 'Arrangement FX', count: '610 Hits', format: '24-Bit WAV' },
];

export const DISCOGRAPHY_RELEASES: ReleaseItem[] = [
  // Main Catalog (26 releases -> 6 full rows of 4 + 2 centered on last row)
  { id: 'r1', title: 'NOCTURNE', artist: 'BI₿HU BEATS', year: '2026', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Fm', duration: '3:14', variant: 'monolith-bw', palette: ['#121212', '#525252', '#e5e5e5'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'r2', title: 'MONARCH', artist: 'BI₿HU BEATS', year: '2026', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 132, musicalKey: 'Em', duration: '2:58', variant: 'butterfly-crimson', palette: ['#1a0505', '#991b1b', '#f87171'], scale: 'phrygian', templateId: 'single-sleeve' },
  { id: 'r3', title: 'BONFIRE', artist: 'BI₿HU BEATS', year: '2025', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 130, musicalKey: 'Am', duration: '3:09', variant: 'bonfire-red', palette: ['#240905', '#dc2626', '#fbbf24'], scale: 'harmonic', templateId: 'tour-poster' },
  { id: 'r4', title: 'HORIZON', artist: 'BI₿HU BEATS', year: '2025', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 138, musicalKey: 'Gm', duration: '3:22', variant: 'eclipse-teal', palette: ['#062825', '#0d9488', '#fde68a'], scale: 'dorian', templateId: 'single-sleeve' },
  { id: 'r5', title: 'OASIS', artist: 'BI₿HU BEATS', year: '2025', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 124, musicalKey: 'Dm', duration: '3:45', variant: 'oasis-amber', palette: ['#3b250e', '#ca8a04', '#7dd3fc'], scale: 'phrygian', templateId: 'soundpack-arch' },
  { id: 'r6', title: 'DESERT FOX', artist: 'BI₿HU BEATS', year: '2025', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Cm', duration: '3:04', variant: 'fox-dusk', palette: ['#2c1106', '#ea580c', '#18181b'], scale: 'harmonic', templateId: 'soundpack-arch' },
  { id: 'r7', title: 'JADE PALACE', artist: 'BI₿HU BEATS', year: '2024', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 126, musicalKey: 'Ebm', duration: '3:31', variant: 'portrait-jade', palette: ['#07261f', '#10b981', '#fda4af'], scale: 'minor', templateId: 'soundpack-arch' },
  { id: 'r8', title: 'FREQUENCY', artist: 'BI₿HU BEATS', year: '2024', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 134, musicalKey: 'F#m', duration: '2:49', variant: 'crt-lime', palette: ['#09150c', '#22c55e', '#d9f99d'], scale: 'dorian', templateId: 'festival-flyer' },
  { id: 'r9', title: 'RED EMBER', artist: 'BI₿HU BEATS', year: '2024', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 125, musicalKey: 'Bm', duration: '3:19', variant: 'horizon-rose', palette: ['#2d0a14', '#e11d48', '#fcd34d'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'r10', title: 'BACK TO EDEN', artist: 'BI₿HU BEATS', year: '2024', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Gm', duration: '3:42', variant: 'neon-forest', palette: ['#081e12', '#16a34a', '#a3e635'], scale: 'phrygian', templateId: 'tour-poster' },
  { id: 'r11', title: 'SHADOW ECHO', artist: 'BI₿HU BEATS', year: '2024', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Am', duration: '2:56', variant: 'stone-duo', palette: ['#1f1e1d', '#78716c', '#f5f5f4'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'r12', title: 'PRETENDER', artist: 'BI₿HU BEATS', year: '2023', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 130, musicalKey: 'Fm', duration: '3:11', variant: 'pretender-acid', palette: ['#171a07', '#84cc16', '#fde047'], scale: 'harmonic', templateId: 'festival-flyer' },
  { id: 'r13', title: 'THE DOORWAY', artist: 'BI₿HU BEATS', year: '2023', category: 'albums', section: 'main', label: 'BI₿HU BEATS', bpm: 120, musicalKey: 'C#m', duration: '4:02', variant: 'portal-blue', palette: ['#050c1e', '#2563eb', '#e0f2fe'], scale: 'minor', templateId: 'tour-poster' },
  { id: 'r14', title: 'WILD RIDE (BLUE)', artist: 'BI₿HU BEATS', year: '2023', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:05', variant: 'wild-ride-cyan', palette: ['#061b29', '#06b6d4', '#f8fafc'], scale: 'dorian', templateId: 'festival-flyer' },
  { id: 'r15', title: 'WILD RIDE (SUNSET)', artist: 'BI₿HU BEATS', year: '2023', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:08', variant: 'wild-ride-amber', palette: ['#3b1806', '#f97316', '#fef08a'], scale: 'harmonic', templateId: 'festival-flyer' },
  { id: 'r16', title: 'SCARLET', artist: 'BI₿HU BEATS', year: '2022', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 140, musicalKey: 'Dm', duration: '3:15', variant: 'crimson-muse', palette: ['#350404', '#dc2626', '#fca5a5'], scale: 'phrygian', templateId: 'single-sleeve' },
  { id: 'r17', title: 'THE GIANT', artist: 'BI₿HU BEATS', year: '2022', category: 'albums', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:54', variant: 'elephant-rust', palette: ['#26120c', '#c2410c', '#fde68a'], scale: 'phrygian', templateId: 'soundpack-arch' },
  { id: 'r18', title: 'BAD', artist: 'BI₿HU BEATS', year: '2022', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Fm', duration: '2:52', variant: 'bad-scarlet', palette: ['#0a0a0a', '#ef4444', '#f5f5f5'], scale: 'minor', templateId: 'tour-poster' },
  { id: 'r19', title: 'DIAMOND IN THE ROUGH', artist: 'BI₿HU BEATS', year: '2022', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 126, musicalKey: 'Abm', duration: '3:18', variant: 'diamond-prism', palette: ['#091224', '#38bdf8', '#f472b6'], scale: 'dorian', templateId: 'single-sleeve' },
  { id: 'r20', title: 'KARAM', artist: 'BI₿HU BEATS', year: '2021', category: 'albums', section: 'main', label: 'BI₿HU BEATS', bpm: 112, musicalKey: 'Gm', duration: '4:16', variant: 'stardust-indigo', palette: ['#130c2e', '#6366f1', '#fde68a'], scale: 'harmonic', templateId: 'soundpack-arch' },
  { id: 'r21', title: '7 DAYS A FREAK', artist: 'BI₿HU BEATS', year: '2021', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 138, musicalKey: 'Dm', duration: '3:27', variant: 'days-ochre', palette: ['#2a1806', '#d97706', '#dc2626'], scale: 'phrygian', templateId: 'soundpack-arch' },
  { id: 'r22', title: 'OBSIDIAN MOON', artist: 'BI₿HU BEATS', year: '2021', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Cm', duration: '3:01', variant: 'moon-obsidian', palette: ['#050505', '#404040', '#f5f5f5'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'r23', title: 'SOLAR ECLIPSE', artist: 'BI₿HU BEATS', year: '2021', category: 'singles', section: 'main', label: 'BI₿HU BEATS', bpm: 132, musicalKey: 'Am', duration: '3:36', variant: 'solar-ring', palette: ['#1a0c02', '#f59e0b', '#fef3c7'], scale: 'harmonic', templateId: 'tour-poster' },
  { id: 'r24', title: 'KOLKATA', artist: 'BI₿HU BEATS', year: '2020', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:29', variant: 'kolkata-night', palette: ['#071921', '#0ea5e9', '#f59e0b'], scale: 'phrygian', templateId: 'soundpack-arch' },
  // Last centered row (2 items)
  { id: 'r25', title: 'ETERNITY', artist: 'BI₿HU BEATS', year: '2020', category: 'albums', section: 'main', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'F#m', duration: '3:48', variant: 'eternity-ice', palette: ['#05212d', '#22d3ee', '#e0f2fe'], scale: 'minor', templateId: 'tour-poster' },
  { id: 'r26', title: 'CLOSE TO YOU', artist: 'BI₿HU BEATS', year: '2020', category: 'collabs', section: 'main', label: 'BI₿HU BEATS', bpm: 136, musicalKey: 'Dm', duration: '3:02', variant: 'skull-ember', palette: ['#140505', '#b91c1c', '#d4d4d8'], scale: 'harmonic', templateId: 'festival-flyer' },

  // Archive & Remixes Section (14 releases -> 3 full rows of 4 + 2 centered on last row)
  { id: 'a1', title: 'DEVOTION (REMIX)', artist: 'BI₿HU BEATS', year: '2019', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 130, musicalKey: 'Em', duration: '3:20', variant: 'devotion-ivory', palette: ['#261a0e', '#d97706', '#fef3c7'], scale: 'phrygian', templateId: 'soundpack-arch' },
  { id: 'a2', title: 'SECRETS (FESTIVAL MIX)', artist: 'BI₿HU BEATS', year: '2019', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Fm', duration: '3:38', variant: 'neon-rose', palette: ['#2b061d', '#ec4899', '#fbcfe8'], scale: 'minor', templateId: 'festival-flyer' },
  { id: 'a3', title: 'SHIVA', artist: 'BI₿HU BEATS', year: '2019', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Am', duration: '3:12', variant: 'shiva-gold', palette: ['#1f1303', '#eab308', '#fef08a'], scale: 'harmonic', templateId: 'soundpack-arch' },
  { id: 'a4', title: 'BADA BOOM', artist: 'BI₿HU BEATS', year: '2018', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Gm', duration: '2:55', variant: 'bada-crimson', palette: ['#2b0707', '#ef4444', '#fde047'], scale: 'phrygian', templateId: 'tour-poster' },
  { id: 'a5', title: 'CANYON FIRE', artist: 'BI₿HU BEATS', year: '2018', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 132, musicalKey: 'Em', duration: '3:17', variant: 'canyon-fire', palette: ['#210c04', '#ea580c', '#fed7aa'], scale: 'phrygian', templateId: 'tour-poster' },
  { id: 'a6', title: 'COUNTRY ROADS', artist: 'BI₿HU BEATS', year: '2018', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 126, musicalKey: 'C#m', duration: '3:28', variant: 'road-warm', palette: ['#24170c', '#b45309', '#f5f5f4'], scale: 'dorian', templateId: 'single-sleeve' },
  { id: 'a7', title: 'SERUM', artist: 'BI₿HU BEATS', year: '2017', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 130, musicalKey: 'Fm', duration: '3:09', variant: 'serum-magenta', palette: ['#0c1230', '#d946ef', '#38bdf8'], scale: 'minor', templateId: 'festival-flyer' },
  { id: 'a8', title: 'ALL NIGHT', artist: 'BI₿HU BEATS', year: '2017', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Bm', duration: '3:41', variant: 'all-night-cyan', palette: ['#051c24', '#06b6d4', '#f1f5f9'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'a9', title: 'BAZAAR (VIP)', artist: 'BI₿HU BEATS', year: '2017', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:24', variant: 'bazaar-copper', palette: ['#2b1304', '#f59e0b', '#fb923c'], scale: 'phrygian', templateId: 'soundpack-arch' },
  { id: 'a10', title: 'LA VIDA', artist: 'BI₿HU BEATS', year: '2016', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Dm', duration: '3:33', variant: 'la-vida-sunset', palette: ['#2b0f1e', '#fb923c', '#fde047'], scale: 'dorian', templateId: 'tour-poster' },
  { id: 'a11', title: 'STAGE ANTHEM', artist: 'BI₿HU BEATS', year: '2016', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 130, musicalKey: 'Am', duration: '3:50', variant: 'stage-beam', palette: ['#0a0a0a', '#737373', '#ffffff'], scale: 'minor', templateId: 'tour-poster' },
  { id: 'a12', title: 'GHOSTS', artist: 'BI₿HU BEATS', year: '2016', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Gm', duration: '3:16', variant: 'ghosts-cream', palette: ['#1c1917', '#dc2626', '#f5f5f4'], scale: 'harmonic', templateId: 'single-sleeve' },
  // Last centered row (2 items)
  { id: 'a13', title: 'ASTRONAUT', artist: 'BI₿HU BEATS', year: '2015', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 128, musicalKey: 'Em', duration: '3:07', variant: 'astronaut-gold', palette: ['#111827', '#d97706', '#e5e7eb'], scale: 'minor', templateId: 'single-sleeve' },
  { id: 'a14', title: 'RELIC', artist: 'BI₿HU BEATS', year: '2015', category: 'remixes', section: 'archive', label: 'BI₿HU BEATS', bpm: 125, musicalKey: 'Dm', duration: '3:44', variant: 'relic-moss', palette: ['#0f1c14', '#65a30d', '#d6d3d1'], scale: 'phrygian', templateId: 'soundpack-arch' },
];
