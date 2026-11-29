import type { EpisodeMedia } from '../types'
/** Only add sources you are authorized to distribute. Empty means unavailable. */
export const episodeMedia: Record<string, EpisodeMedia> = {
  s1e1: {
    sources: [
      {
        id: 'test-mp4',
        url: '/videos/test.mp4',
        type: 'mp4',
        label: 'Тестовое видео / Test video',
      },
    ],
    subtitles: [],
  },
  s8e1: {
    sources: [
      {
        id: 's8e1-mp4',
        url: '/videos/S8E1.mp4',
        type: 'mp4',
        label: 'S8E1',
      },
    ],
    subtitles: [],
  },
}
export const mediaFor = (id: string): EpisodeMedia =>
  episodeMedia[id] ?? { sources: [], subtitles: [] }
