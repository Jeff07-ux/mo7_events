// Shared data for the sub-service page variants (preview routes under /variants/).
import { SERVICES, type Service } from '../data/services';
import { SUB_SERVICES, type SubService } from '../data/subServices';
import MEDIA from '../data/media.json';
import VIDEOS from '../data/videos.json';

type Photo = { id: string; src: string; sm: string; width: number; height: number };
type Video = { id: string; src: string; poster: string; width: number; height: number; duration: number };

const M = MEDIA as Record<string, Omit<Photo, 'id'>>;
const V = VIDEOS as Record<string, Omit<Video, 'id'>>;

export const pad = (n: number) => String(n).padStart(2, '0');

export function subPaths() {
  return SERVICES.flatMap((s) => (SUB_SERVICES[s.slug] ?? []).map((sub, index) => ({ params: { slug: s.slug, sub: sub.slug }, props: { service: s, sub, index } })));
}

export function subMedia(service: Service, sub: SubService, index: number) {
  const siblings = SUB_SERVICES[service.slug] ?? [];
  const photos: Photo[] = sub.gallery.filter((id) => M[id]).map((id) => ({ id, ...M[id] }));
  const films: Video[] = sub.videos.filter((id) => V[id]).map((id) => ({ id, ...V[id] }));
  const cover = films[0]?.poster ?? photos[0]?.src ?? (sub.media && M[sub.media]?.src) ?? undefined;
  return {
    siblings,
    photos,
    films,
    cover,
    prev: siblings[(index - 1 + siblings.length) % siblings.length],
    next: siblings[(index + 1) % siblings.length],
    book: `/contact/?service=${encodeURIComponent(service.name)}&topic=${encodeURIComponent(sub.name)}`,
    thumb: (x: SubService) => {
      const v = x.videos.find((id) => V[id]);
      if (v) return V[v].poster;
      return x.media && M[x.media] ? M[x.media].sm : undefined;
    },
  };
}
