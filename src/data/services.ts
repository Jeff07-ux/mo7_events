// Service list taken from MO7Events Instagram captions (2026).
import type { ASSET_MANIFEST } from '../original/config/assets';

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  body: string[];
  includes: string[];
  idealFor: string[];
  assetKey: keyof typeof ASSET_MANIFEST;
}

export const SERVICES: Service[] = [
  {
    slug: 'photography-film',
    name: 'Photography & Film',
    tagline: 'Visual Storytelling',
    summary: 'Complete, discreet coverage of your event, from the first detail to the last dance.',
    body: [
      'We document every event as a story: the preparations, the glances, the evening light, the moments nobody sees coming.',
      'Photographers and filmmakers work together on one shot plan, so nothing is repeated and nothing is missed.',
    ],
    includes: ['Dedicated photographer and filmmaker', 'Venue scouting and shot plan', 'Editorial retouching and color grading', 'Private online gallery'],
    idealFor: ['Weddings', 'Private celebrations', 'Concerts & live performances', 'Exhibitions & shows'],
    assetKey: 'service_photography_film',
  },
  {
    slug: 'films-best-of',
    name: 'Wedding Films & Best-of',
    tagline: 'Cinematic Edits',
    summary: 'Wedding trailers and best-of films edited like a short film.',
    body: [
      'Cinematic trailer, long-form film or party best-of: every edit follows the rhythm of your day and its music.',
      'Delivered in high definition, ready for the living-room screen and for social media.',
    ],
    includes: ['Wedding trailer', 'Long-form wedding film', 'Party best-of', 'Vertical cut for Instagram'],
    idealFor: ['Weddings', 'Corporate events', 'Brand launches'],
    assetKey: 'proj_love_story',
  },
  {
    slug: 'drone',
    name: 'Aerial Drone Coverage',
    tagline: 'From Above',
    summary: 'Spectacular aerial views that show the full scale of your venue.',
    body: [
      'Palaces, riads, Palmeraie estates or the Atlas: the drone reveals architecture and staging from the sky.',
      'Flights follow the required authorisations and keep guests safe.',
    ],
    includes: ['Aerial photo and video', 'Opening shots for your film', 'Pre-event scouting'],
    idealFor: ['Outdoor weddings', 'Estates & palaces', 'Corporate events'],
    assetKey: 'contact_backdrop',
  },
  {
    slug: 'magic-mirror',
    name: 'Magic Mirror Photo Booth',
    tagline: 'Touch & Print',
    summary: 'An elegant mirror that invites guests to pose and hands them a printed keepsake.',
    body: [
      'More than an animation: a decor piece in its own right that fits into your staging.',
      'Every guest receives an instant print, plus a digital copy by QR code.',
    ],
    includes: ['Instant photos', 'Personalised print design', 'Digital photos via QR code', 'Props for original poses', 'On-site attendant'],
    idealFor: ['Weddings', 'Birthdays', 'Private parties', 'Corporate evenings'],
    assetKey: 'booth_magic_mirror',
  },
  {
    slug: 'video-booth-360',
    name: '360° Video Booth',
    tagline: 'Slow-Motion Orbit',
    summary: 'A rotating platform that films guests in spectacular slow motion.',
    body: [
      'The moment guests share the same night: a 360° slow-motion clip, branded to your event.',
      'Instant delivery to phones, no app needed.',
    ],
    includes: ['360° platform and lighting', 'Custom video overlay', 'Instant sharing', 'Dedicated operator'],
    idealFor: ['Weddings', 'Brand launches', 'Afterparties', 'Corporate mixers'],
    assetKey: 'service_production',
  },
  {
    slug: 'photo-booth',
    name: 'Photo Booth & Selfie Booth',
    tagline: 'Custom Branded',
    summary: 'A refined photo booth designed around your decor and your party.',
    body: [
      'Backdrop, lighting and print frame are chosen with you to match the decoration.',
      'Unlimited prints for the length of the service.',
    ],
    includes: ['Booth and studio lighting', 'Custom print frame', 'Prints and digital copies', 'Props'],
    idealFor: ['Birthdays', 'Baptisms', 'Private parties', 'Team building'],
    assetKey: 'booth_360_video',
  },
  {
    slug: 'corporate-events',
    name: 'Corporate & Event Production',
    tagline: 'Direction & Execution',
    summary: 'Congresses, conferences, seminars and team building, covered with the rigour they demand.',
    body: [
      'We follow your programme minute by minute: speakers, workshops, gala dinners, award ceremonies.',
      'Express delivery for internal communication and social media, during the event if needed.',
    ],
    includes: ['Multi-room photo and video coverage', 'Interviews and testimonials', 'Recap film', 'Express delivery'],
    idealFor: ['Congresses', 'Seminars', 'Conferences', 'Team building'],
    assetKey: 'proj_corporate',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
