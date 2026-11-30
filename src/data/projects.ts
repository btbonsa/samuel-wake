export type Platform = 'Instagram' | 'TikTok' | 'YouTube';

export type ReelItem = {
  id: string;
  title: string;
  platform: Platform;
  client: string;
  concept: string;
  highlight: string;
  /** Direct video file: local path (/videos/x.mp4) or a full https://…mp4 URL */
  src?: string;
  /** Optional link to the original post (TikTok / Instagram / YouTube) */
  url?: string;
  poster?: string;
  tags: string[];
  /** 'current' = actively managed client work, 'past' = previous experience */
  status: 'current' | 'past';
};

type SharedReelFields = Omit<ReelItem, 'id' | 'url'>;

// Details shared by all reels of the same client
const kanu: SharedReelFields = {
  title: 'Promotional Content',
  platform: 'TikTok',
  client: '',
  concept:
    'A collaboration with Kanu to promote the business, raise awareness, attract customers and support its growth through fun interviews, interactive challenges and special giveaways. 🎤🎁',
  highlight: '112.3k followers',
  tags: [],
  status: 'current',
};

const elanet: SharedReelFields = {
  title: 'Funny Interviews',
  platform: 'TikTok',
  client: 'Elanet',
  concept:
    'Fun interviews with tricky questions that challenge participants to think carefully, with exciting giveaways for correct answers. 🎁😂',
  highlight: '1.2k followers',
  tags: [],
  status: 'current',
};

const agapeMedia: SharedReelFields = {
  title: 'Biblical Concepts and Christian Life',
  platform: 'TikTok',
  client: 'Agape Media',
  concept:
    'Explore key biblical teachings and practical guidance to help you grow in faith, character and service.',
  highlight: '9.1k followers',
  tags: [],
  status: 'current',
};

const udayFreshJuice: SharedReelFields = {
  title: 'Promotional Content',
  platform: 'TikTok',
  client: 'Uday Fresh Juice',
  concept:
    'Engaging promotional content with a complete video script, attention-grabbing hooks, compelling marketing messages and a strong call to action.',
  highlight: '183 followers',
  tags: [],
  status: 'past',
};

const tecnoMobileHoleta: SharedReelFields = {
  ...udayFreshJuice,
  client: 'Tecno Mobile Holeta',
  highlight: '1.7k followers',
};

// TikTok posts auto-fill title/client/tags from the video's metadata.
// Leave those fields as '' (or tags: []) to use the fetched values.
// To add a reel, add a line below with a new, unique `id`.
export const reels: ReelItem[] = [
  // Kanu
  { ...kanu, id: 'reel-1', url: 'https://www.tiktok.com/@calii33777/video/7709033066768960776?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...kanu, id: 'reel-2', url: 'https://www.tiktok.com/@calii33777/video/7706182392679107858?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...kanu, id: 'reel-3', url: 'https://www.tiktok.com/@calii33777/video/7691701795239972103?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },

  // Elanet
  { ...elanet, id: 'reel-4', url: 'https://vt.tiktok.com/ZSsYqSNrB' },
  { ...elanet, id: 'reel-5', url: 'https://www.tiktok.com/@elanet/video/7689116739388345618?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...elanet, id: 'reel-6', url: 'https://www.tiktok.com/@elanet/video/7679096929174785288?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...elanet, id: 'reel-7', url: 'https://vt.tiktok.com/ZSsYskjm2/' },

  // Agape Media
  { ...agapeMedia, id: 'reel-8', url: 'https://www.tiktok.com/@agape_30/video/7678447252725157141?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...agapeMedia, id: 'reel-9', url: 'https://www.tiktok.com/@agape_30/video/7599785247953276180?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },

  // Uday Fresh Juice
  { ...udayFreshJuice, id: 'reel-10', url: 'https://www.tiktok.com/@uday.fresh.juice/video/7666110272695946503?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...udayFreshJuice, id: 'reel-11', url: 'https://www.tiktok.com/@uday.fresh.juice/video/7666480546448444690?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
  { ...udayFreshJuice, id: 'reel-12', url: 'https://www.tiktok.com/@uday.fresh.juice/video/7667223563123969288?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },

  // Tecno Mobile Holeta
  { ...tecnoMobileHoleta, id: 'reel-13', url: 'https://www.tiktok.com/@tecnomobilehole81/video/7663898930270309652?is_from_webapp=1&sender_device=pc&web_id=7694643338901620276' },
];

export type PlatformFilter = 'All' | Platform;
export const PLATFORMS: PlatformFilter[] = ['All', 'Instagram', 'TikTok', 'YouTube'];