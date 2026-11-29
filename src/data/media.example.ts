import type { EpisodeMedia } from '../types'
/** Documentation only: this file is not imported by the application.
 * Replace every example URL with a source you have permission to distribute,
 * then copy the relevant episode entry into episodeMedia in media.ts.
 */
export const exampleMedia: Record<string, EpisodeMedia> = {
  s1e1: {
    poster: '/images/your-authorized-poster.jpg',
    sources: [
      {
        id: 'ru-1080',
        url: 'https://media.example.com/got/s01/e01-ru.mp4',
        type: 'mp4',
        language: 'ru',
        label: 'Русский',
        quality: '1080p',
      },
      {
        id: 'en-1080',
        url: 'https://media.example.com/got/s01/e01-en.mp4',
        type: 'mp4',
        language: 'en',
        label: 'English',
        quality: '1080p',
      },
      {
        id: 'hls',
        url: 'https://media.example.com/got/s01/e01/master.m3u8',
        type: 'hls',
        label: 'HLS · RU / EN',
        multiAudio: true,
      },
    ],
    subtitles: [
      { url: '/subtitles/s01e01.ru.vtt', language: 'ru', label: 'Русские' },
      { url: '/subtitles/s01e01.en.vtt', language: 'en', label: 'English' },
    ],
  },
}
