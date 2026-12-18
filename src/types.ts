export type PageRoute = 'home' | 'production' | 'music' | 'layers';

export interface ShowEvent {
  id: string;
  month: string;
  day: string;
  weekday: string;
  title: string;
  time: string;
  location: string;
  venue: string;
  hasTickets: boolean;
  ticketPrice?: string;
}

export type CoverVariant =
  | 'arch-emerald'
  | 'arch-ivory'
  | 'monolith-bw'
  | 'butterfly-crimson'
  | 'bonfire-red'
  | 'eclipse-teal'
  | 'oasis-amber'
  | 'fox-dusk'
  | 'portrait-jade'
  | 'crt-lime'
  | 'horizon-rose'
  | 'neon-forest'
  | 'stone-duo'
  | 'pretender-acid'
  | 'portal-blue'
  | 'wild-ride-cyan'
  | 'wild-ride-amber'
  | 'crimson-muse'
  | 'elephant-rust'
  | 'bad-scarlet'
  | 'diamond-prism'
  | 'stardust-indigo'
  | 'days-ochre'
  | 'moon-obsidian'
  | 'solar-ring'
  | 'neon-rose'
  | 'shiva-gold'
  | 'kolkata-night'
  | 'sage-saffron'
  | 'bada-crimson'
  | 'canyon-fire'
  | 'road-warm'
  | 'serum-magenta'
  | 'devotion-ivory'
  | 'trio-bronze'
  | 'nocturne-plum'
  | 'all-night-cyan'
  | 'stage-beam'
  | 'la-vida-sunset'
  | 'bazaar-copper'
  | 'infinity-bronze'
  | 'eternity-ice'
  | 'skull-ember'
  | 'ghosts-cream'
  | 'void-crimson'
  | 'astronaut-gold'
  | 'relic-moss';

export interface SoundPack {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  year: string;
  image?: string;
  variant?: CoverVariant;
  samples: string;
  size: string;
  description: string;
  highlights: string[];
  bpmRange: string;
  scale: 'phrygian' | 'minor' | 'harmonic' | 'dorian';
}

export type ReleaseCategory = 'singles' | 'albums' | 'collabs' | 'remixes';

export interface ReleaseItem {
  id: string;
  title: string;
  artist: string;
  year: string;
  category: ReleaseCategory;
  section: 'main' | 'archive';
  label: string;
  bpm: number;
  musicalKey: string;
  duration: string;
  variant: CoverVariant;
  palette: [string, string, string];
  scale: 'phrygian' | 'minor' | 'harmonic' | 'dorian';
  templateId: string;
}

export interface SvgLayerTemplate {
  id: string;
  name: string;
  subtitle: string;
  svg: string;
}
