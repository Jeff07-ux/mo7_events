// Projects shown on the homepage grid and on /portfolio/.
// Title, category and cover come from PORTFOLIO_ITEMS (src/original/config/assets.ts).
// This file adds the story, services used, gallery (ids of /media/2026/NN.webp) and Instagram post.
import { PORTFOLIO_ITEMS, ASSET_MANIFEST, type PortfolioItem } from '../original/config/assets';
import MEDIA from './media.json';
import VIDEOS from './videos.json';

export const CATEGORIES = [
  { slug: 'weddings', name: 'Weddings', intro: 'Wedding days told with restraint, emotion and precision.' },
  { slug: 'private-events', name: 'Private Events', intro: 'Birthdays, baptisms and private parties.' },
  { slug: 'corporate', name: 'Corporate', intro: 'Congresses, seminars and gala evenings covered end to end.' },
  { slug: 'concerts-shows', name: 'Concerts & Shows', intro: 'Live stages, lights and crowds, in multi-camera and aerial coverage.' },
  { slug: 'photo-booth', name: 'Photo Booth', intro: 'Magic Mirror and photo booths built into your staging.' },
] as const;

type MediaId = keyof typeof MEDIA;

interface Details {
  services: string[];
  excerpt: string;
  story: string[];
  date?: string;
  gallery: MediaId[];
  post: MediaId; // Instagram post or reel to link to
}

// Facebook video ids (see src/data/videos.json) shown on each project page; first = main film.
const FILMS: Record<string, string[]> = {
  'color-of-love': ['1504450694938006', '1171019459206441'],
  'a-love-story': ['4495070700743505', '1416800830328907'],
  'loliveraie-de-latlas': ['2004372657632153'],
  'the-magic-mirror': ['1978973383063583', '1825481168466291', '1011181658210814', '1869010753647613'],
  'congresses-seminars': ['1497282048968641', '797228089666250', '2007775393104706', '687271161017909'],
  'live-performances': ['1843043033680973'],
  'salle-floritta': ['2256323685223708'],
  'birthday-in-marrakech': ['28815474928105031'],
  'from-above': ['1843750913295898', '1581939066506785'],
};

// Studio films not tied to one event (wedding reportage, team, services).
export const STUDIO_FILMS = [
  { id: '1716178140011233', title: 'Every moment deserves to be remembered' },
  { id: '1470341438528618', title: 'Our services' },
  { id: '994115630313784', title: 'Wedding reportage' },
  { id: '1605764271338445', title: 'A young, professional team' },
  { id: '37079130505033863', title: 'Wedding reportage II' },
  { id: '826184177116001', title: 'Behind the team' },
];

const DETAILS: Record<string, Details> = {
  'color-of-love': {
    services: ['photography-videography', 'photography-videography'],
    excerpt: 'A wedding in full colour, with a fire show that lit up the night.',
    story: ['Every event is a story. This one is written in colour, from the ceremony to the fire performers at midnight.'],
    gallery: ['02', '06', '26'],
    post: '02',
  },
  'a-love-story': {
    services: ['photography-videography', 'photography-videography', 'photography-videography'],
    excerpt: 'A day of emotion, cut like a cinema trailer.',
    story: ['More than a wedding: a day full of emotion and moments the couple will relive for a lifetime.', 'Aerial shots open the film on the venue and its reflecting pool.'],
    gallery: ['04', '16', '20'],
    post: '04',
  },
  'loliveraie-de-latlas': {
    services: ['photography-videography', 'photography-videography'],
    excerpt: 'Weddings at L’Oliveraie de l’Atlas, from the bridal details to the evening show.',
    story: ['Shoes and flowers before the ceremony, the bride among the olive trees, fire and light after dark.'],
    date: 'April & October 2026',
    gallery: ['13', '17', '26'],
    post: '13',
  },
  'the-magic-mirror': {
    services: ['magic-photobooth'],
    excerpt: 'The Magic Mirror arrives at MO7Events: instant prints and keepsakes to take home.',
    story: ['More than an animation: a mirror that invites guests to pose, with a welcome screen designed for each couple, here Emna & Idir on 16 May 2026.', 'Red carpet, gold stanchions and props complete the set.'],
    gallery: ['05', '15', '21', '25'],
    post: '05',
  },
  'palais-azale': {
    services: ['photography-videography'],
    excerpt: 'Bridal preparations at Palais Azalé, photographed with intimacy.',
    story: ['The quiet hour before the ceremony: hair, make-up and the bride’s monogrammed robe.'],
    date: 'March 2026',
    gallery: ['28', '30'],
    post: '28',
  },
  'congresses-seminars': {
    services: ['event-planning', 'photography-videography'],
    excerpt: 'Congresses, conferences, seminars and team building, covered minute by minute.',
    story: ['Whatever the event, team building, conference or corporate evening, MO7Events brings the crew and equipment to capture every key moment.'],
    gallery: ['03', '22', '27', '33'],
    post: '03',
  },
  'live-performances': {
    services: ['photography-videography', 'photography-videography'],
    excerpt: 'Singers, stages and dance floors, in multi-camera coverage.',
    story: ['Several operators, one direction: every angle of the performance, ready for the best-of film.'],
    gallery: ['14', '32', '07'],
    post: '14',
  },
  'salle-floritta': {
    services: ['photography-videography', 'photography-videography'],
    excerpt: 'A traditional Marrakech wedding at Salle Floritta, with the dakka marrakchia procession.',
    story: ['Drums, traditional dress and a hall full of light, captured with the caterers, negafa and designers who made the night.'],
    gallery: ['35', '12', '36'],
    post: '35',
  },
  'birthday-in-marrakech': {
    services: ['magic-photobooth', 'photography-videography'],
    excerpt: 'Smiles, joy and keepsakes for a birthday in Marrakech.',
    story: ['A photo booth with props for the guests, and a photographer for the buffet, the cake and every moment in between.'],
    gallery: ['11', '31', '29'],
    post: '11',
  },
  'la-maison-des-oliviers': {
    services: ['photography-videography'],
    excerpt: 'Arches, gardens and Moroccan light at La Maison des Oliviers.',
    story: ['A venue made for photographs: earth-toned walls, olive trees and wide gardens.'],
    date: 'July 2026',
    gallery: ['23', '09', '20'],
    post: '23',
  },
  'from-above': {
    services: ['photography-videography', 'photography-videography'],
    excerpt: 'Spectacular aerial views and unique angles.',
    story: ['Take height with MO7Events: the drone shows the staging, the lights and the scale of the night.'],
    gallery: ['08', '10', '01'],
    post: '08',
  },
};

export interface Project extends PortfolioItem, Details {
  slug: string;
  title: string;
  image: { src: string; alt: string };
  instagram: string;
  photos: { src: string; sm: string; width: number; height: number }[];
  films: string[];
}

export const PROJECTS: Project[] = PORTFOLIO_ITEMS.map((item) => {
  const d = DETAILS[item.id];
  return {
    ...item,
    ...d,
    services: [...new Set(d.services)],
    slug: item.id,
    title: item.titlePlaceholder,
    image: { src: ASSET_MANIFEST[item.assetKey].src, alt: ASSET_MANIFEST[item.assetKey].alt },
    instagram: MEDIA[d.post].instagram,
    photos: d.gallery.map((id) => MEDIA[id]),
    films: (FILMS[item.id] ?? []).filter((id) => id in VIDEOS),
  };
});

export const projectsByService = (slug: string) => PROJECTS.filter((p) => p.services.includes(slug));
export const projectsByCategory = (slug: string) => PROJECTS.filter((p) => p.category === slug);
export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
