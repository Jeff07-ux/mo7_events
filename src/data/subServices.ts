import MEDIA from './media.json';
import VIDEOS from './videos.json';

// Sub-services for each main service (keyed by service slug).
// media / gallery: image ids from /public/media/2026/NN.webp (src/data/media.json).
// videos: Facebook video ids from src/data/videos.json.
export interface SubService {
  slug: string;
  name: string;
  desc: string;
  media?: string;
  intro: string[];
  highlights: string[];
  gallery: string[];
  videos: string[];
  /** Media type shown on the page: video-only, photo-only, or both. */
  kind?: 'video' | 'photo' | 'mixed';
}

export const SUB_SERVICES: Record<string, SubService[]> = {
  'photography-videography': [
    {
      slug: 'wedding-photography', name: 'Wedding Photography', media: '30',
      desc: 'Ceremony, portraits and party, edited in our editorial colour grade.',
      intro: ['From the first details of the morning to the last dance, we photograph your wedding as a story, with natural moments and composed portraits.', 'Every image is retouched and colour graded by hand, then delivered in a private gallery to share with your family.'],
      highlights: ['Preparations, ceremony and party', 'Couple and family portraits', 'Editorial colour grading', 'Private online gallery'],
      gallery: ['30', '17', '13', '28', '06', '16'],
      videos: [],
      kind: 'photo',
    },
    {
      slug: 'event-videography', name: 'Event Videography', media: '14',
      desc: 'Multi-camera filming of entrances, speeches and the dance floor.',
      intro: ['Several cameras follow the key moments of your event: entrances, speeches, performances and the dance floor.', 'Sound and image are recorded together so every speech and song is kept in full.'],
      highlights: ['Multi-camera coverage', 'Speeches and performances recorded in full', 'Clean audio capture', 'Edited film delivered after the event'],
      gallery: [],
      videos: ['1843043033680973', '994115630313784', '37079130505033863'],
      kind: 'video',
    },
    {
      slug: 'wedding-trailer-film', name: 'Wedding Trailer & Film', media: '04',
      desc: 'A cinematic trailer and a long-form film of your day.',
      intro: ['A short cinematic trailer to share, and a long-form film to keep: both are edited to the rhythm and music of your day.', 'Aerial shots, details and emotions come together like a short film.'],
      highlights: ['Cinematic trailer', 'Long-form wedding film', 'Music chosen with you', 'High-definition delivery'],
      gallery: [],
      videos: ['4495070700743505', '1504450694938006', '1416800830328907'],
      kind: 'video',
    },
    {
      slug: 'party-best-of', name: 'Party Best-of', media: '02',
      desc: 'A fast, rhythmic edit that keeps the energy of the night.',
      intro: ['The best moments of the night in one energetic edit: the entrance, the show, the dance floor.', 'Ideal to share with guests the next day.'],
      highlights: ['Fast, rhythmic edit', 'Shows and performances', 'Dance-floor highlights', 'Ready to share'],
      gallery: [],
      videos: ['2256323685223708', '1171019459206441', '1504450694938006'],
      kind: 'video',
    },
    {
      slug: 'aerial-drone-coverage', name: 'Aerial Drone Coverage', media: '08',
      desc: 'Venue reveals and night aerials of the staging.',
      intro: ['Palaces, riads and gardens reveal their full scale from the sky.', 'At night, the drone shows the staging and lighting of your event from angles no ground camera can reach.'],
      highlights: ['Venue reveal shots', 'Night aerials of the staging', 'Opening shots for your film', 'Flights planned with the venue'],
      gallery: [],
      videos: ['1843750913295898', '1581939066506785'],
      kind: 'video',
    },
    {
      slug: 'bridal-preparations', name: 'Bridal Preparations', media: '28',
      desc: 'Hair, make-up and the quiet hour before the ceremony.',
      intro: ['The quiet hour before the ceremony: hair, make-up, the dress and the details.', 'We work discreetly alongside your make-up artist and family.'],
      highlights: ['Hair and make-up', 'Dress and jewellery details', 'Moments with family', 'Discreet presence'],
      gallery: ['28', '30', '13', '06'],
      videos: [],
      kind: 'photo',
    },
    {
      slug: 'engagement-henna-nights', name: 'Engagement & Henna Nights', media: '06',
      desc: 'Intimate coverage of the celebrations before the wedding.',
      intro: ['Engagement parties and the celebrations before the wedding, photographed with the same care as the big day.', 'Traditional moments, music and family, kept for good.'],
      highlights: ['Engagement parties', 'Traditional celebrations', 'Family portraits', 'Edited photo gallery'],
      gallery: ['06', '35', '36', '12'],
      videos: [],
      kind: 'photo',
    },
    {
      slug: 'social-media-reels', name: 'Social Media Reels', media: '07',
      desc: 'Vertical cuts ready for Instagram, TikTok and Stories.',
      intro: ['Short vertical edits made for Instagram, TikTok and Stories, so you can share your event while everyone still talks about it.'],
      highlights: ['Vertical 9:16 format', 'Music and pacing for social', 'Quick turnaround', 'Ready to post'],
      gallery: [],
      videos: ['1716178140011233', '1470341438528618', '1843043033680973'],
      kind: 'video',
    },
  ],
  'event-planning': [
    {
      slug: 'congresses-conferences', name: 'Congresses & Conferences', media: '03',
      desc: 'Speakers, rooms and audience coordinated and covered.',
      intro: ['Congresses and conferences follow a tight programme. We plan with your team and cover every session, speaker and room.'],
      highlights: ['Programme followed minute by minute', 'Speakers and audience', 'Exhibition stands', 'Fast delivery for communication'],
      gallery: ['03', '33', '27'],
      videos: ['1497282048968641'],
    },
    {
      slug: 'seminars-team-building', name: 'Seminars & Team Building', media: '22',
      desc: 'Sessions, workshops and outdoor activities for your teams.',
      intro: ['Seminars, workshops and team-building activities, organised and captured for your internal communication.'],
      highlights: ['Workshops and sessions', 'Outdoor activities', 'Team portraits', 'Recap film'],
      gallery: ['22', '33', '34'],
      videos: ['797228089666250', '2007775393104706', '687271161017909'],
    },
    {
      slug: 'gala-dinners-receptions', name: 'Gala Dinners & Receptions', media: '09',
      desc: 'Table settings, staging and award moments of the evening.',
      intro: ['Gala dinners and receptions, from the table settings to the award ceremony and the evening that follows.'],
      highlights: ['Table settings and decor', 'Branded screens', 'Award moments', 'Guest portraits'],
      gallery: ['09', '07', '29'],
      videos: [],
    },
    {
      slug: 'weddings-private-events', name: 'Weddings & Private Events', media: '31',
      desc: 'Birthdays, baptisms and private parties, organised end to end.',
      intro: ['Birthdays, baptisms and private parties, organised with you and captured from start to finish.'],
      highlights: ['Planning with you', 'Coordination with caterers and decorators', 'Photo booth for guests', 'Photo and film coverage'],
      gallery: ['31', '11', '29', '35'],
      videos: ['28815474928105031'],
    },
    {
      slug: 'stage-screens', name: 'Stage & Screens', media: '32',
      desc: 'Stage setup, branded screens and lighting with your venue.',
      intro: ['Stage, branded screens and lighting, set up with your venue so the room looks its best for guests and cameras.'],
      highlights: ['Stage setup', 'Branded screens', 'Lighting', 'Coordination with the venue'],
      gallery: ['32', '24', '07'],
      videos: [],
    },
    {
      slug: 'multi-camera-production', name: 'Multi-Camera Production', media: '24',
      desc: 'Several cameras and a control desk for live stage moments.',
      intro: ['Several cameras and a control desk for stage moments, speeches and shows, recorded for your recap film.'],
      highlights: ['Several camera angles', 'Control desk on site', 'Stage and speeches', 'Recap film'],
      gallery: ['24', '27', '18', '22'],
      videos: ['994115630313784', '37079130505033863'],
    },
  ],
  'magic-photobooth': [
    {
      slug: 'magic-mirror', name: 'Magic Mirror', media: '25',
      desc: 'A full-length mirror that invites guests to pose.',
      intro: ['More than an animation: a full-length mirror that invites guests to pose, and a decor piece in its own right.', 'A welcome screen designed for your event greets every guest.'],
      highlights: ['Full-length mirror', 'Personalised welcome screen', 'Instant prints', 'Fits your decor'],
      gallery: ['25', '05', '15', '21'],
      videos: ['1978973383063583', '1825481168466291'],
    },
    {
      slug: 'instant-prints', name: 'Instant Prints', media: '05',
      desc: 'Guests leave with a printed keepsake seconds after the pose.',
      intro: ['Seconds after the pose, guests hold their printed photo, with a layout designed around your names, date and colours.'],
      highlights: ['Prints in seconds', 'Personalised layout', 'Your names and date', 'A keepsake for every guest'],
      gallery: ['05', '25'],
      videos: ['1011181658210814'],
    },
    {
      slug: 'red-carpet-set', name: 'Red Carpet Set', media: '15',
      desc: 'Red carpet, gold stanchions and lighting that frame the booth.',
      intro: ['A red carpet, gold stanchions and studio lighting turn the booth into a moment of its own.'],
      highlights: ['Red carpet', 'Gold stanchions', 'Studio lighting', 'Indoor or outdoor'],
      gallery: ['15', '21'],
      videos: ['1869010753647613'],
    },
    {
      slug: 'photo-selfie-booth', name: 'Photo & Selfie Booth', media: '11',
      desc: 'A refined booth with studio lighting, styled to your decor.',
      intro: ['A refined photo booth with studio lighting, styled to match your decoration, for birthdays, parties and corporate evenings.'],
      highlights: ['Studio lighting', 'Styled to your decor', 'Prints and digital copies', 'Props included'],
      gallery: ['11', '31'],
      videos: ['28815474928105031'],
    },
    {
      slug: 'qr-code-digital-copies', name: 'QR Code Digital Copies', media: '21',
      desc: 'Every photo sent to guests’ phones by QR code.',
      intro: ['Every photo is also available on guests’ phones by scanning a QR code, ready to share the same night.'],
      highlights: ['Scan and download', 'No app needed', 'Share the same night', 'Works with every print'],
      gallery: ['21', '05'],
      videos: [],
    },
    {
      slug: 'props-attendant', name: 'Props & Attendant', media: '19',
      desc: 'Curated props and a host who guides guests all evening.',
      intro: ['A curated box of props for playful photos, and a host who welcomes and guides guests all evening.'],
      highlights: ['Curated props', 'Dedicated host', 'Guests guided all evening', 'Smooth queue'],
      gallery: ['19', '11'],
      videos: ['826184177116001'],
    },
  ],
  'video-booth-360': [
    {
      slug: '360-slow-motion-clips', name: '360° Slow-Motion Clips',
      desc: 'A rotating arm films guests in spectacular slow motion.',
      intro: ['Guests step onto the platform while a rotating arm films them in spectacular slow motion.'],
      highlights: ['Rotating platform', 'Slow-motion video', 'Groups or solo', 'A highlight of the night'],
      gallery: [], videos: [],
    },
    {
      slug: 'custom-video-overlay', name: 'Custom Video Overlay',
      desc: 'Your names, date and colours on every clip.',
      intro: ['Every clip carries an overlay designed for your event: names, date and colours.'],
      highlights: ['Designed for your event', 'Names and date', 'Your colours', 'Consistent on every clip'],
      gallery: [], videos: [],
    },
    {
      slug: 'instant-phone-sharing', name: 'Instant Phone Sharing',
      desc: 'Clips delivered to guests’ phones on the spot, no app needed.',
      intro: ['Clips are sent to guests’ phones on the spot, ready to post the same night.'],
      highlights: ['Delivered on the spot', 'No app needed', 'Ready for social', 'Shared the same night'],
      gallery: [], videos: [],
    },
    {
      slug: 'lighting-operator', name: 'Lighting & Operator',
      desc: 'Studio lighting and an operator for the whole service.',
      intro: ['Studio lighting around the platform and an operator who runs the booth for the whole service.'],
      highlights: ['Studio lighting', 'Dedicated operator', 'Setup and breakdown', 'Safe platform use'],
      gallery: [], videos: [],
    },
  ],
};


export const subBySlug = (service: string, sub: string) => SUB_SERVICES[service]?.find((x) => x.slug === sub);

/** Card thumbnail: video sub-services use their first film poster, others their photo. */
export const subThumb = (sub: SubService): { src: string; sm: string; isVideo: boolean } | undefined => {
  const V = VIDEOS as Record<string, { poster: string }>;
  const M = MEDIA as Record<string, { src: string; sm: string }>;
  if (sub.kind === 'video' && sub.videos[0] && V[sub.videos[0]]) return { src: V[sub.videos[0]].poster, sm: V[sub.videos[0]].poster, isVideo: true };
  if (sub.media && M[sub.media]) return { ...M[sub.media], isVideo: false };
  return undefined;
};
