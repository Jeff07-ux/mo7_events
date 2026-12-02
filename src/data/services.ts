// MO7Events services: four main services, each with its sub-services (src/data/subServices.ts).
import type { ASSET_MANIFEST } from '../original/config/assets';

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  body: string[];
  idealFor: string[];
  assetKey: keyof typeof ASSET_MANIFEST;
}

export const SERVICES: Service[] = [
  {
    slug: 'photography-videography',
    name: 'Photography & Videography',
    tagline: 'Visual Storytelling',
    summary: 'Photographs, films and aerial views of your event, from the first detail to the last dance.',
    body: [
      'We document every event as a story: the preparations, the glances, the evening light, the moments nobody sees coming.',
      'Photographers, filmmakers and our drone pilot work on one shot plan, so nothing is repeated and nothing is missed.',
    ],
    idealFor: ['Weddings', 'Engagements', 'Private celebrations', 'Concerts & shows', 'Corporate events'],
    assetKey: 'service_photography_film',
  },
  {
    slug: 'event-planning',
    name: 'Event Planning',
    tagline: 'Direction & Execution',
    summary: 'From corporate congresses to private celebrations, we help plan, produce and capture your event.',
    body: [
      'We follow your programme minute by minute: speakers, workshops, gala dinners, award ceremonies and the party that follows.',
      'Staging, screens and multi-camera production are coordinated with your venue and suppliers.',
    ],
    idealFor: ['Congresses', 'Seminars', 'Team building', 'Gala dinners', 'Private events'],
    assetKey: 'service_production',
  },
  {
    slug: 'magic-photobooth',
    name: 'Magic Photobooth',
    tagline: 'Touch & Print',
    summary: 'The Magic Mirror and our photo booths: guests pose, print and take home a keepsake of your event.',
    body: [
      'More than an animation: a decor piece in its own right, styled to fit your staging.',
      'Every guest receives an instant print, plus a digital copy by QR code.',
    ],
    idealFor: ['Weddings', 'Birthdays', 'Private parties', 'Corporate evenings'],
    assetKey: 'booth_magic_mirror',
  },
  {
    slug: 'video-booth-360',
    name: '360° Video Booth',
    tagline: 'Slow-Motion Orbit',
    summary: 'A rotating platform that films guests in spectacular slow motion, shared the same night.',
    body: [
      'The moment guests share the same night: a 360° slow-motion clip, branded to your event.',
      'Instant delivery to phones, no app needed.',
    ],
    idealFor: ['Weddings', 'Brand launches', 'Afterparties', 'Corporate mixers'],
    assetKey: 'proj_live',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
