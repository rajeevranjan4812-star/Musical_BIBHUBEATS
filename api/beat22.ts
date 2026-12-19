const BEAT22_API_URL = 'https://api-server.illpeoplemusic.com/api/v2/beat/public-list';
const BEAT22_USER_ID = '6a7b70d0053e71c21f320b57';
const MP3_LICENCE_ID = '61ae8d9596a68cd4a8173d55';
const BEAT22_STORE_URL = 'https://beat22.com/@bibhubeat';

interface ServerlessReq {
  method?: string;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

interface RawPrice {
  licence?: string;
  final_price?: number;
  regular?: number;
}

interface RawBeat {
  _id?: string;
  id?: string;
  title?: string;
  tempo?: number;
  key?: string;
  genre?: string;
  cover_picture?: string;
  createdAt?: string;
  prices?: RawPrice[];
  producer?: { store?: { general?: { name?: string } } };
}

function formatKey(raw?: string): string {
  if (!raw) return '—';
  return raw
    .replace(/_sharp__/gi, '# ')
    .replace(/_flat__/gi, 'b ')
    .replace(/_sharp_/gi, '# ')
    .replace(/_flat_/gi, 'b ')
    .replace(/_/g, ' ')
    .trim()
    .split(/\s+/)
    .map((p) => (p.length ? p[0].toUpperCase() + p.slice(1).toLowerCase() : p))
    .join(' ');
}

function formatGenre(raw?: string): string | undefined {
  if (!raw) return undefined;
  return raw
    .replace(/_/g, ' ')
    .trim()
    .split(/\s+/)
    .map((p) => (p.length ? p[0].toUpperCase() + p.slice(1).toLowerCase() : p))
    .join(' ');
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const upstream = await fetch(BEAT22_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        filter: { created_by: BEAT22_USER_ID },
        page: { offset: 0, limit: 50 },
      }),
    });

    if (!upstream.ok) {
      res.status(502).json({ error: 'Failed to reach Beat22' });
      return;
    }

    const payload = (await upstream.json()) as { data?: RawBeat[] };
    const rawItems = Array.isArray(payload.data) ? payload.data : [];

    const beats = rawItems
      .map((b) => {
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
          musicalKey: formatKey(b.key),
          price: chosenPrice !== undefined ? `₹${chosenPrice}` : 'View Price',
          coverUrl:
            typeof b.cover_picture === 'string' && b.cover_picture.startsWith('https://')
              ? b.cover_picture
              : undefined,
          genre: formatGenre(b.genre),
          createdAt: typeof b.createdAt === 'string' ? b.createdAt : undefined,
          href: BEAT22_STORE_URL,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => {
        const ta = a.createdAt ? Date.parse(a.createdAt) : 0;
        const tb = b.createdAt ? Date.parse(b.createdAt) : 0;
        return tb - ta;
      });

    // Edge cache for 2 minutes on Vercel so newly uploaded beats appear automatically
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');
    res.status(200).json({ beats });
  } catch {
    res.status(502).json({ error: 'Unable to fetch Beat22 catalog' });
  }
}
