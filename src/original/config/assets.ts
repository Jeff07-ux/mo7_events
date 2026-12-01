/**
 * Centralized media for MO7Events.
 *
 * All images are MO7Events' own 2026 Instagram covers, imported with
 * scripts/import-media.mjs into /public/media/2026/ (NN = post order, newest first).
 */

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  creditNote: string;
}

const m = (id: string, alt: string, note = 'MO7Events · Instagram 2026'): MediaAsset => ({
  id,
  src: `/media/2026/${id}.webp`,
  alt,
  creditNote: note,
});

export const ASSET_MANIFEST: Record<string, MediaAsset> = {
  // Section 01: Hero
  hero_main: m('01', 'Night wedding reception in a Marrakech garden, stage lights over the guests'),

  // Section 02: Brand Introduction
  intro_primary: m('23', 'Moroccan arched gateway at La Maison des Oliviers, Marrakech'),
  intro_secondary: m('13', 'Bridal shoes and flowers before the ceremony at L’Oliveraie de l’Atlas'),

  // Section 03: Services
  service_photography_film: m('30', 'Bride holding her bouquet in a white gown'),
  service_interactive: m('15', 'MO7Events Magic Mirror on a red carpet with gold stanchions'),
  service_production: m('32', 'Event hall with MO7Events stage screen and chandelier'),

  // Section 05: Booths
  booth_magic_mirror: m('25', 'Magic Mirror photo booth with a floral welcome screen'),
  booth_360_video: m('11', 'MO7Events photo booth with props for a birthday in Marrakech'),

  // Section 06: Behind the scenes
  bts_crew_01: m('24', 'MO7Events live video control monitor during an event'),
  bts_crew_02: m('18', 'Camera monitor framing a bride during a wedding shoot'),
  bts_rig_03: m('27', 'Cameras on tripods in front of a lit stage'),

  // Section 07: Contact
  contact_backdrop: m('10', 'Aerial drone view of an evening event in Marrakech'),

  // Project covers
  proj_color_of_love: m('02', 'Fire performer during the Color of Love wedding'),
  proj_love_story: m('04', 'Aerial view of a garden wedding venue with a reflecting pool'),
  proj_oliveraie: m('17', 'Bride with red roses at L’Oliveraie de l’Atlas'),
  proj_palais_azale: m('28', 'Bride getting ready in a monogrammed robe at Palais Azalé'),
  proj_maison_oliviers: m('23', 'Arched gateway at La Maison des Oliviers'),
  proj_floritta: m('35', 'Traditional dakka marrakchia procession at Salle Floritta'),
  proj_corporate: m('03', 'Corporate exhibition stand dressed in red light'),
  proj_magic_mirror: m('05', 'Magic Mirror welcome screen for Emna & Idir, 16 May 2026'),
  proj_birthday: m('31', 'Birthday buffet and cake table in Marrakech'),
  proj_drone: m('08', 'Drone view of a night event with stage lighting'),
  proj_live: m('14', 'Singer performing live for wedding guests'),
};

export type PortfolioCategory =
  | 'all'
  | 'weddings'
  | 'private-events'
  | 'corporate'
  | 'concerts-shows'
  | 'photo-booth';

export interface PortfolioItem {
  id: string;
  assetKey: keyof typeof ASSET_MANIFEST;
  titlePlaceholder: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  location: string;
  formatLabel: string;
  colSpanClass: string;
  aspectClass: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 'color-of-love', assetKey: 'proj_color_of_love', titlePlaceholder: 'Color of Love', category: 'weddings', categoryLabel: 'Weddings', location: 'Marrakech, Morocco', formatLabel: 'Photography & Film', colSpanClass: 'md:col-span-7', aspectClass: 'aspect-[16/10]' },
  { id: 'a-love-story', assetKey: 'proj_love_story', titlePlaceholder: 'A Love Story', category: 'weddings', categoryLabel: 'Weddings', location: 'Marrakech, Morocco', formatLabel: 'Wedding Trailer & Drone', colSpanClass: 'md:col-span-5', aspectClass: 'aspect-[4/5]' },
  { id: 'loliveraie-de-latlas', assetKey: 'proj_oliveraie', titlePlaceholder: 'L’Oliveraie de l’Atlas', category: 'weddings', categoryLabel: 'Weddings', location: 'L’Oliveraie de l’Atlas, Marrakech', formatLabel: 'Wedding Reportage', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'the-magic-mirror', assetKey: 'proj_magic_mirror', titlePlaceholder: 'The Magic Mirror', category: 'photo-booth', categoryLabel: 'Photo Booth', location: 'Marrakech, Morocco', formatLabel: 'Magic Mirror Photo Booth', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'palais-azale', assetKey: 'proj_palais_azale', titlePlaceholder: 'Palais Azalé', category: 'weddings', categoryLabel: 'Weddings', location: 'Palais Azalé, Marrakech', formatLabel: 'Bridal Preparations', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'congresses-seminars', assetKey: 'proj_corporate', titlePlaceholder: 'Congresses & Seminars', category: 'corporate', categoryLabel: 'Corporate', location: 'Marrakech, Morocco', formatLabel: 'Event Coverage', colSpanClass: 'md:col-span-5', aspectClass: 'aspect-[4/5]' },
  { id: 'live-performances', assetKey: 'proj_live', titlePlaceholder: 'Live Performances', category: 'concerts-shows', categoryLabel: 'Concerts & Shows', location: 'Marrakech, Morocco', formatLabel: 'Multi-Cam Coverage', colSpanClass: 'md:col-span-7', aspectClass: 'aspect-[16/10]' },
  { id: 'salle-floritta', assetKey: 'proj_floritta', titlePlaceholder: 'Salle Floritta', category: 'weddings', categoryLabel: 'Weddings', location: 'Salle Floritta, Marrakech', formatLabel: 'Traditional Wedding', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'birthday-in-marrakech', assetKey: 'proj_birthday', titlePlaceholder: 'A Birthday in Marrakech', category: 'private-events', categoryLabel: 'Private Events', location: 'Marrakech, Morocco', formatLabel: 'Photo Booth & Film', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'la-maison-des-oliviers', assetKey: 'proj_maison_oliviers', titlePlaceholder: 'La Maison des Oliviers', category: 'weddings', categoryLabel: 'Weddings', location: 'La Maison des Oliviers, Marrakech', formatLabel: 'Venue & Wedding', colSpanClass: 'md:col-span-4', aspectClass: 'aspect-[3/4]' },
  { id: 'from-above', assetKey: 'proj_drone', titlePlaceholder: 'From Above', category: 'concerts-shows', categoryLabel: 'Concerts & Shows', location: 'Marrakech, Morocco', formatLabel: 'Aerial Drone', colSpanClass: 'md:col-span-12', aspectClass: 'aspect-[21/9]' },
];
