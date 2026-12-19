export const BEAT22_STORE_URL = 'https://beat22.com/@bibhubeat';
export const BEAT22_USER_ID = '6a7b70d0053e71c21f320b57';
export const BEAT22_API_URL = 'https://api-server.illpeoplemusic.com/api/v2/beat/public-list';

// Standard MP3 Lease licence ID on Beat22 (matches store display price e.g. ₹599, ₹999)
const MP3_LICENCE_ID = '61ae8d9596a68cd4a8173d55';

export interface Beat22Listing {
  id: string;
  title: string;
  producer: string;
  bpm: number;
  musicalKey: string;
  price: string;
  coverUrl?: string;
  genre?: string;
  createdAt?: string;
  href: string;
}

export interface SampleAudioTrack {
  id: string;
  title: string;
  durationLabel: string;
  audioSrc: string;
  exploreHref: string;
}

export const SAMPLE_AUDIO_TRACKS: SampleAudioTrack[] = [
  {
    id: 'dark-drill-beat',
    title: 'Dark Drill Beat',
    durationLabel: '0:57',
    audioSrc: '/assets/audio/dark-drill-beat.mp3',
    exploreHref: BEAT22_STORE_URL,
  },
  {
    id: 'spanish-guitar-track-beat',
    title: 'Spanish Guitar Track Beat',
    durationLabel: '1:09',
    audioSrc: '/assets/audio/spanish-guitar-track-beat.mp3',
    exploreHref: BEAT22_STORE_URL,
  },
  {
    id: 'soulful-lofi-beat',
    title: 'Soulful lofi beat',
    durationLabel: '0:46',
    audioSrc: '/assets/audio/soulful-lofi-beat.mp3',
    exploreHref: BEAT22_STORE_URL,
  },
];

// Fallback snapshot matching beat22.com/@bibhubeat so the page renders instantaneously
export const FALLBACK_BEAT22_BEATS: Beat22Listing[] = [
  {
    id: '6afeb4ac9586e06179ef9fdf',
    title: 'DESI RUTBA haryanvi',
    producer: 'Bibhu Beat',
    bpm: 106,
    musicalKey: 'D# Minor',
    price: '₹599',
    coverUrl:
      'https://illpeoplemusic-v2-asserts-dev.s3.ap-south-1.amazonaws.com/beats/user-6a7b70d0053e71c21f320b57/beat-274749/cover-picture.jpg',
    genre: 'Hip Hop',
    createdAt: '2026-11-19T08:34:52.110Z',
    href: BEAT22_STORE_URL,
  },
  {
    id: '6a9d4f65bbb895008575484b',
    title: 'saza e maut dril',
    producer: 'Bibhu Beat',
    bpm: 140,
    musicalKey: 'F Minor',
    price: '₹999',
    coverUrl:
      'https://illpeoplemusic-v2-asserts-dev.s3.ap-south-1.amazonaws.com/beats/user-6a7b70d0053e71c21f320b57/beat-268338/cover-picture.jpg',
    genre: 'Drill',
    createdAt: '2026-09-06T11:32:53.905Z',
    href: BEAT22_STORE_URL,
  },
];

interface RawBeat22Price {
  licence?: string;
  final_price?: number;
  regular?: number;
}

interface RawBeat22Item {
  _id?: string;
  id?: string;
  title?: string;
  tempo?: number;
  key?: string;
  genre?: string;
  cover_picture?: string;
  createdAt?: string;
  prices?: RawBeat22Price[];
  producer?: {
    store?: {
      general?: {
        name?: string;
      };
    };
  };
}

export function formatBeat22Key(raw?: string): string {
  if (!raw) return '—';
  return raw
    .replace(/_sharp__/gi, '# ')
    .replace(/_flat__/gi, 'b ')
    .replace(/_sharp_/gi, '# ')
    .replace(/_flat_/gi, 'b ')
    .replace(/_/g, ' ')
    .trim()
    .split(/\s+/)
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1).toLowerCase() : part))
    .join(' ');
}

export function formatBeat22Genre(raw?: string): string | undefined {
  if (!raw) return undefined;
  return raw
    .replace(/_/g, ' ')
    .trim()
    .split(/\s+/)
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1).toLowerCase() : part))
    .join(' ');
}

export function normalizeBeat22Items(rawItems: unknown): Beat22Listing[] {
  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .map((entry): Beat22Listing | null => {
      const b = entry as RawBeat22Item;
      const id = b._id || b.id;
      const title = b.title?.trim();
      if (!id || !title) return null;

      const prices = Array.isArray(b.prices) ? b.prices : [];
      const mp3Tier = prices.find((p) => p.licence === MP3_LICENCE_ID);
      const numericPrices = prices
        .map((p) => p.final_price ?? p.regular)
        .filter((n): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0);
      const chosenPrice =
        mp3Tier?.final_price ??
        mp3Tier?.regular ??
        (numericPrices.length > 0 ? Math.min(...numericPrices) : undefined);

      return {
        id,
        title,
        producer: b.producer?.store?.general?.name?.trim() || 'Bibhu Beat',
        bpm: typeof b.tempo === 'number' ? Math.round(b.tempo) : 0,
        musicalKey: formatBeat22Key(b.key),
        price: chosenPrice !== undefined ? `₹${chosenPrice}` : 'View Price',
        coverUrl:
          typeof b.cover_picture === 'string' && b.cover_picture.startsWith('https://')
            ? b.cover_picture
            : undefined,
        genre: formatBeat22Genre(b.genre),
        createdAt: typeof b.createdAt === 'string' ? b.createdAt : undefined,
        href: BEAT22_STORE_URL,
      };
    })
    .filter((item): item is Beat22Listing => item !== null)
    .sort((a, b) => {
      const ta = a.createdAt ? Date.parse(a.createdAt) : 0;
      const tb = b.createdAt ? Date.parse(b.createdAt) : 0;
      return tb - ta;
    });
}
