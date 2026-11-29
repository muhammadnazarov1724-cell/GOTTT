import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  Film,
  AlertCircle,
  RotateCcw,
  RotateCw,
  Languages,
  Subtitles,
  Settings2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from 'lucide-react'
import type Hls from 'hls.js'
import type { Episode, EpisodeMedia, Language } from '../types'
import { usePreferences } from '../services/preferences'
import { useLocale } from '../services/locale'
import { readStored, writeStored } from '../services/storage'
interface NativeTrack {
  language: string
  label: string
  enabled: boolean
}
interface NativeTracks extends ArrayLike<NativeTrack> {
  addEventListener?: (type: string, listener: () => void) => void
  removeEventListener?: (type: string, listener: () => void) => void
}
type AudioVideo = HTMLVideoElement & { audioTracks?: NativeTracks }
export default function VideoPlayer({ episode, media }: { episode: Episode; media: EpisodeMedia }) {
  const { txt, pick } = useLocale()
  const { progress, saveProgress, watched, toggleWatched } = usePreferences()
  const [audioPreference, setAudioPreference] = useState(() =>
    readStored<Language>('audio', 'ru', (v): v is Language => v === 'ru' || v === 'en'),
  )
  const [sourceId, setSourceId] = useState(
    () =>
      media.sources.find((s) => s.language === audioPreference)?.id ?? media.sources[0]?.id ?? '',
  )
  const [error, setError] = useState<'network' | 'unsupported' | 'decode' | null>(null)
  const [retry, setRetry] = useState(0)
  const [tracks, setTracks] = useState<{ id: number; name: string; language: string }[]>([])
  const [audioTrack, setAudioTrack] = useState(0)
  const [levels, setLevels] = useState<{ id: number; label: string }[]>([])
  const [level, setLevel] = useState(-1)
  const [subtitle, setSubtitle] = useState('off')
  const [failedSubs, setFailedSubs] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [speedMenu, setSpeedMenu] = useState(false)
  const [subtitleMenu, setSubtitleMenu] = useState(false)
  const [controlsHidden, setControlsHidden] = useState(false)
  const videoRef = useRef<AudioVideo>(null)
  const hlsRef = useRef<Hls | null>(null)
  const controlsTimerRef = useRef<number | null>(null)
  const restoreRef = useRef(progress[episode.id]?.position ?? 0)
  const lastSaved = useRef(0)
  const callbacks = useRef({ saveProgress, toggleWatched, watched })
  callbacks.current = { saveProgress, toggleWatched, watched }
  const source = media.sources.find((s) => s.id === sourceId)
  useEffect(() => {
    const video = videoRef.current
    if (!video || !source) return
    let disposed = false
    let nativeTracks: NativeTracks | undefined
    const save = () => {
      if (
        video.duration > 0 &&
        Number.isFinite(video.duration) &&
        Number.isFinite(video.currentTime)
      ) {
        callbacks.current.saveProgress(episode.id, {
          position: Math.min(video.currentTime, video.duration),
          duration: video.duration,
          updatedAt: Date.now(),
        })
      }
    }
    const time = () => {
      if (Date.now() - lastSaved.current > 4000) {
        save()
        lastSaved.current = Date.now()
      }
    }
    const syncNative = () => {
      if (!video.audioTracks) return
      nativeTracks = video.audioTracks
      setTracks(
        Array.from(nativeTracks).map((track, id) => ({
          id,
          name: track.label || track.language || `Track ${id + 1}`,
          language: track.language,
        })),
      )
      const enabled = Array.from(nativeTracks).findIndex((track) => track.enabled)
      setAudioTrack(Math.max(0, enabled))
    }
    const metadata = () => {
      setLoading(false)
      if (restoreRef.current > 0 && Number.isFinite(video.duration)) {
        video.currentTime = Math.min(restoreRef.current, Math.max(0, video.duration - 1))
      }
      syncNative()
      nativeTracks?.addEventListener?.('addtrack', syncNative)
    }
    const nativeError = () => {
      const code = video.error?.code
      setError(code === 4 ? 'unsupported' : code === 3 ? 'decode' : 'network')
      setLoading(false)
    }
    const ended = () => {
      save()
      if (!callbacks.current.watched.includes(episode.id))
        callbacks.current.toggleWatched(episode.id)
    }
    setError(null)
    setTracks([])
    setLevels([])
    setLevel(-1)
    setLoading(true)
    video.addEventListener('loadedmetadata', metadata)
    video.addEventListener('timeupdate', time)
    video.addEventListener('pause', save)
    video.addEventListener('ended', ended)
    video.addEventListener('error', nativeError)
    window.addEventListener('pagehide', save)
    const connect = async () => {
      if (source.type === 'mp4') {
        if (!video.canPlayType('video/mp4')) {
          setError('unsupported')
          setLoading(false)
          return
        }
        video.src = source.url
        video.load()
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = source.url
        video.load()
      } else {
        try {
          const { default: HlsClass } = await import('hls.js')
          if (disposed) return
          if (!HlsClass.isSupported()) {
            setError('unsupported')
            setLoading(false)
            return
          }
          const hls = new HlsClass({ enableWorker: true })
          hlsRef.current = hls
          hls.on(HlsClass.Events.MANIFEST_PARSED, () => {
            if (disposed) return
            setLevels(
              hls.levels.map((l, id) => ({
                id,
                label: l.height ? `${l.height}p` : `${Math.round(l.bitrate / 1000)} kbps`,
              })),
            )
            setLoading(false)
          })
          hls.on(HlsClass.Events.AUDIO_TRACKS_UPDATED, (_event, data) => {
            if (disposed) return
            const values = data.audioTracks.map((track, id) => ({
              id,
              name: track.name || track.lang || `Track ${id + 1}`,
              language: track.lang ?? '',
            }))
            setTracks(values)
            const preferred = values.find((t) =>
              t.language.toLowerCase().startsWith(audioPreference),
            )
            if (preferred) {
              hls.audioTrack = preferred.id
              setAudioTrack(preferred.id)
            }
          })
          hls.on(HlsClass.Events.AUDIO_TRACK_SWITCHED, (_event, data) => setAudioTrack(data.id))
          hls.on(HlsClass.Events.ERROR, (_event, data) => {
            if (data.fatal && !disposed) {
              setError(
                data.type === HlsClass.ErrorTypes.NETWORK_ERROR
                  ? 'network'
                  : data.type === HlsClass.ErrorTypes.MEDIA_ERROR
                    ? 'decode'
                    : 'unsupported',
              )
              setLoading(false)
            }
          })
          hls.loadSource(source.url)
          hls.attachMedia(video)
        } catch {
          if (!disposed) {
            setError('unsupported')
            setLoading(false)
          }
        }
      }
    }
    void connect()
    return () => {
      disposed = true
      save()
      video.removeEventListener('loadedmetadata', metadata)
      video.removeEventListener('timeupdate', time)
      video.removeEventListener('pause', save)
      video.removeEventListener('ended', ended)
      video.removeEventListener('error', nativeError)
      window.removeEventListener('pagehide', save)
      nativeTracks?.removeEventListener?.('addtrack', syncNative)
      hlsRef.current?.destroy()
      hlsRef.current = null
      video.removeAttribute('src')
      video.load()
    }
    // The player reconnects only when its actual source changes. UI language is independent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source?.url, source?.type, retry, episode.id])
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    Array.from(video.textTracks).forEach((track) => {
      track.mode = track.language === subtitle ? 'showing' : 'disabled'
    })
  }, [subtitle, sourceId])
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const sync = () => {
      setIsPlaying(!video.paused && !video.ended)
      setCurrentTime(Number.isFinite(video.currentTime) ? video.currentTime : 0)
      setDuration(Number.isFinite(video.duration) ? video.duration : 0)
      setVolume(video.volume)
      setMuted(video.muted)
      if (video.paused) setControlsHidden(false)
    }
    const fullscreenChange = () => setFullscreen(document.fullscreenElement === video.parentElement)
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    video.addEventListener('timeupdate', sync)
    video.addEventListener('durationchange', sync)
    video.addEventListener('volumechange', sync)
    document.addEventListener('fullscreenchange', fullscreenChange)
    sync()
    return () => {
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
      video.removeEventListener('timeupdate', sync)
      video.removeEventListener('durationchange', sync)
      video.removeEventListener('volumechange', sync)
      document.removeEventListener('fullscreenchange', fullscreenChange)
    }
  }, [sourceId])
  useEffect(
    () => () => {
      if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current)
    },
    [],
  )
  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '0:00'
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    return hours
      ? `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${minutes}:${String(secs).padStart(2, '0')}`
  }
  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }
  const seekBy = (seconds: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + seconds))
  }
  const seekTo = (seconds: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = seconds
  }
  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
  }
  const changeVolume = (next: number) => {
    const video = videoRef.current
    if (!video) return
    video.volume = next
    video.muted = next === 0
  }
  const toggleFullscreen = async () => {
    const frame = videoRef.current?.parentElement
    if (!frame) return
    if (document.fullscreenElement) await document.exitFullscreen()
    else await frame.requestFullscreen()
  }
  const showControls = () => {
    setControlsHidden(false)
    if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current)
    if (videoRef.current && !videoRef.current.paused) {
      controlsTimerRef.current = window.setTimeout(() => setControlsHidden(true), 2000)
    }
  }
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const frame = videoRef.current?.parentElement
      if (!frame) return
      const target = event.target as HTMLElement
      if (
        target.closest('input, select, textarea, [contenteditable="true"]') ||
        (!frame.matches(':hover') &&
          document.fullscreenElement !== frame &&
          !frame.contains(document.activeElement))
      )
        return

      const key = event.key.toLowerCase()
      if (key === 'f') {
        event.preventDefault()
        void toggleFullscreen()
        return
      }
      if (key === ' ' || key === 'k') {
        event.preventDefault()
        togglePlayback()
        showControls()
        return
      }
      if (key === 'm') {
        event.preventDefault()
        toggleMute()
        showControls()
        return
      }
      if (key === 'j' || event.key === 'ArrowLeft') {
        event.preventDefault()
        seekBy(key === 'j' ? -10 : -5)
        showControls()
        return
      }
      if (key === 'l' || event.key === 'ArrowRight') {
        event.preventDefault()
        seekBy(key === 'l' ? 10 : 5)
        showControls()
        return
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault()
        const video = videoRef.current
        if (!video) return
        const next = Math.max(
          0,
          Math.min(1, video.volume + (event.key === 'ArrowUp' ? 0.05 : -0.05)),
        )
        changeVolume(next)
        showControls()
        return
      }
      if (key === 'c') {
        event.preventDefault()
        const available = media.subtitles.filter((sub) => !failedSubs.includes(sub.url))
        if (available.length === 0) return
        if (subtitle === 'off') setSubtitle(available[0].language)
        else {
          const currentIndex = available.findIndex((sub) => sub.language === subtitle)
          setSubtitle(
            currentIndex < 0 || currentIndex === available.length - 1
              ? 'off'
              : available[currentIndex + 1].language,
          )
        }
        showControls()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })
  const changeSource = (id: string) => {
    restoreRef.current = videoRef.current?.currentTime || restoreRef.current
    const next = media.sources.find((s) => s.id === id)
    if (next?.language) {
      setAudioPreference(next.language)
      writeStored('audio', next.language)
    }
    setSourceId(id)
  }
  const changeTrack = (id: number) => {
    setAudioTrack(id)
    if (hlsRef.current) hlsRef.current.audioTrack = id
    else if (videoRef.current?.audioTracks)
      Array.from(videoRef.current.audioTracks).forEach((track, index) => {
        track.enabled = index === id
      })
    const lang = tracks.find((t) => t.id === id)?.language.slice(0, 2)
    if (lang === 'ru' || lang === 'en') {
      setAudioPreference(lang)
      writeStored('audio', lang)
    }
  }
  if (!source)
    return (
      <div className="player-empty">
        <div className="player-empty-art" />
        <div className="player-empty-content">
          <span className="player-empty-icon">
            <Film size={30} strokeWidth={1} />
          </span>
          <p className="eyebrow">
            S{String(episode.season).padStart(2, '0')} / E{String(episode.number).padStart(2, '0')}
          </p>
          <h2>{txt('Видео пока не подключено', 'Video is not connected yet')}</h2>
          <p>
            {txt(
              'Здесь появится серия, когда владелец проекта добавит источник с разрешением на показ.',
              'This episode will appear here when the project owner adds a source authorized for streaming.',
            )}
          </p>
          <span className="player-empty-status">
            <span />
            {txt('Ожидается легальный источник', 'Awaiting an authorized source')}
          </span>
        </div>
      </div>
    )
  return (
    <div className="video-player">
      <div
        className={`video-frame ${controlsHidden ? 'controls-hidden' : ''}`}
        tabIndex={0}
        onMouseDown={(event) => event.currentTarget.focus()}
        onMouseMove={showControls}
        onMouseEnter={showControls}
        onMouseLeave={() => {
          if (isPlaying) setControlsHidden(true)
        }}
      >
        <video
          ref={videoRef}
          playsInline
          crossOrigin="anonymous"
          preload="metadata"
          poster={media.poster}
          onClick={togglePlayback}
          onPlay={showControls}
          onPause={() => setControlsHidden(false)}
          aria-label={`${pick(episode.title)} — ${txt('видеоплеер', 'video player')}`}
        >
          {media.subtitles
            .filter((s) => !failedSubs.includes(s.url))
            .map((sub) => (
              <track
                key={sub.url}
                kind="subtitles"
                src={sub.url}
                srcLang={sub.language}
                label={sub.label}
                onError={() => {
                  setFailedSubs((p) => [...p, sub.url])
                  if (subtitle === sub.language) setSubtitle('off')
                }}
              />
            ))}
        </video>
        <div className={`center-player-actions ${isPlaying ? 'is-playing' : ''}`}>
          <button
            type="button"
            className={`center-player-button center-player-toggle ${isPlaying ? 'is-playing' : ''}`}
            onClick={togglePlayback}
            aria-label={isPlaying ? txt('Пауза', 'Pause') : txt('Воспроизвести', 'Play')}
          >
            {isPlaying ? (
              <Pause size={27} fill="currentColor" />
            ) : (
              <Play size={27} fill="currentColor" />
            )}
          </button>
        </div>
        <div className="cinematic-controls" aria-label={txt('Управление видео', 'Video controls')}>
          <input
            className="player-timeline"
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => seekTo(Number(event.target.value))}
            aria-label={txt('Позиция видео', 'Video position')}
            style={{ '--timeline-progress': `${duration ? (currentTime / duration) * 100 : 0}%` } as CSSProperties}
          />
          <div className="cinematic-controls-row">
            <div className="control-group">
              <button
                type="button"
                className="player-control"
                onClick={togglePlayback}
                aria-label={isPlaying ? txt('Пауза', 'Pause') : txt('Воспроизвести', 'Play')}
              >
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
              </button>
              <button
                type="button"
                className="player-control"
                onClick={() => seekBy(-10)}
                aria-label={txt('Назад на 10 секунд', 'Back 10 seconds')}
              >
                <RotateCcw size={17} />
              </button>
              <button
                type="button"
                className="player-control"
                onClick={() => seekBy(10)}
                aria-label={txt('Вперёд на 10 секунд', 'Forward 10 seconds')}
              >
                <RotateCw size={17} />
              </button>
              <button
                type="button"
                className="player-control"
                onClick={toggleMute}
                aria-label={muted ? txt('Включить звук', 'Unmute') : txt('Выключить звук', 'Mute')}
              >
                {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                className="player-volume"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(event) => changeVolume(Number(event.target.value))}
                aria-label={txt('Громкость', 'Volume')}
                style={{ '--timeline-progress': `${(muted ? 0 : volume) * 100}%` } as CSSProperties}
              />
              <span className="player-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
            <div className="control-group control-group-right">
              <div className="player-menu-anchor">
                <button
                  type="button"
                  className={`player-control player-subtitles ${subtitle !== 'off' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSubtitleMenu((open) => !open)
                    setSpeedMenu(false)
                  }}
                  aria-label={txt('Субтитры', 'Subtitles')}
                  aria-expanded={subtitleMenu}
                >
                  <Subtitles size={19} />
                </button>
                {subtitleMenu && (
                  <div className="player-menu subtitle-menu" role="menu">
                    <span className="player-menu-title">{txt('Субтитры', 'Subtitles')}</span>
                    <button
                      type="button"
                      className={subtitle === 'off' ? 'is-active' : ''}
                      onClick={() => {
                        setSubtitle('off')
                        setSubtitleMenu(false)
                      }}
                    >
                      {txt('Выключены', 'Off')}
                    </button>
                    {media.subtitles
                      .filter((sub) => !failedSubs.includes(sub.url))
                      .map((sub) => (
                        <button
                          type="button"
                          key={sub.url}
                          className={subtitle === sub.language ? 'is-active' : ''}
                          onClick={() => {
                            setSubtitle(sub.language)
                            setSubtitleMenu(false)
                          }}
                        >
                          {sub.label}
                        </button>
                      ))}
                    {media.subtitles.filter((sub) => !failedSubs.includes(sub.url)).length === 0 && (
                      <span className="player-menu-empty">
                        {txt('Субтитры недоступны', 'Subtitles unavailable')}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="player-menu-anchor">
                <button
                  type="button"
                  className="player-control player-speed-button"
                  onClick={() => {
                    setSpeedMenu((open) => !open)
                    setSubtitleMenu(false)
                  }}
                  aria-label={txt('Скорость воспроизведения', 'Playback speed')}
                  aria-expanded={speedMenu}
                >
                  <Settings2 size={18} />
                  <span>{playbackRate}×</span>
                </button>
                {speedMenu && (
                  <div className="player-menu speed-menu" role="menu">
                    <span className="player-menu-title">
                      {txt('Скорость', 'Playback speed')}
                    </span>
                    {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                      <button
                        type="button"
                        key={rate}
                        className={playbackRate === rate ? 'is-active' : ''}
                        onClick={() => {
                          setPlaybackRate(rate)
                          if (videoRef.current) videoRef.current.playbackRate = rate
                          setSpeedMenu(false)
                        }}
                      >
                        {rate}×
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                className="player-control"
                onClick={() => void toggleFullscreen()}
                aria-label={fullscreen ? txt('Выйти из полноэкранного режима', 'Exit fullscreen') : txt('Полноэкранный режим', 'Fullscreen')}
              >
                {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            </div>
          </div>
        </div>
        {loading && !error && (
          <div className="player-loading" role="status">
            {txt('Загрузка источника…', 'Loading source…')}
          </div>
        )}
        {error && (
          <div className="player-error" role="alert">
            <AlertCircle size={28} />
            <h3>
              {error === 'network'
                ? txt('Источник недоступен', 'Source unavailable')
                : error === 'decode'
                  ? txt('Не удалось декодировать видео', 'Video could not be decoded')
                  : txt('Формат не поддерживается', 'Unsupported format')}
            </h3>
            <p>
              {error === 'network'
                ? txt(
                    'Проверьте соединение или выберите другой подключённый источник.',
                    'Check your connection or choose another connected source.',
                  )
                : txt(
                    'Этот источник не воспроизводится в вашем браузере. Попробуйте другой источник или браузер.',
                    'Your browser cannot play this source. Try another source or browser.',
                  )}
            </p>
            <button
              className="button secondary small"
              onClick={() => {
                restoreRef.current = videoRef.current?.currentTime || restoreRef.current
                setRetry((p) => p + 1)
              }}
            >
              <RotateCcw size={14} />
              {txt('Повторить', 'Retry')}
            </button>
          </div>
        )}
      </div>
      <div className="player-settings">
        {media.sources.length > 1 && (
          <label>
            <Languages size={16} />
            <span>{txt('Источник / аудио', 'Source / audio')}</span>
            <select value={sourceId} onChange={(e) => changeSource(e.target.value)}>
              {media.sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                  {s.quality ? ` · ${s.quality}` : ''}
                </option>
              ))}
            </select>
          </label>
        )}
        {tracks.length > 1 && (
          <label>
            <Languages size={16} />
            <span>{txt('Аудиодорожка', 'Audio track')}</span>
            <select value={audioTrack} onChange={(e) => changeTrack(Number(e.target.value))}>
              {tracks.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {media.subtitles.some((s) => !failedSubs.includes(s.url)) && (
          <label>
            <Subtitles size={16} />
            <span>{txt('Субтитры', 'Subtitles')}</span>
            <select value={subtitle} onChange={(e) => setSubtitle(e.target.value)}>
              <option value="off">{txt('Выключены', 'Off')}</option>
              {media.subtitles
                .filter((s) => !failedSubs.includes(s.url))
                .map((sub) => (
                  <option key={sub.url} value={sub.language}>
                    {sub.label}
                  </option>
                ))}
            </select>
          </label>
        )}
        {levels.length > 1 && (
          <label>
            <Settings2 size={16} />
            <span>{txt('Качество', 'Quality')}</span>
            <select
              value={level}
              onChange={(e) => {
                const next = Number(e.target.value)
                setLevel(next)
                if (hlsRef.current) hlsRef.current.currentLevel = next
              }}
            >
              <option value={-1}>{txt('Авто', 'Auto')}</option>
              {levels.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {failedSubs.length > 0 && (
        <p className="content-note" role="status">
          {txt(
            'Некоторые субтитры не загрузились и были отключены.',
            'Some subtitles failed to load and have been disabled.',
          )}
        </p>
      )}
    </div>
  )
}
