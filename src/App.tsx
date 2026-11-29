import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { PreferencesProvider } from './services/preferences'
import { useLocale } from './services/locale'
const Seasons = lazy(() => import('./pages/Seasons'))
const Season = lazy(() => import('./pages/Season'))
const Watch = lazy(() => import('./pages/Watch'))
const Characters = lazy(() => import('./pages/Characters'))
const Character = lazy(() => import('./pages/Character'))
const Actor = lazy(() => import('./pages/Actor'))
const Houses = lazy(() => import('./pages/Houses'))
const House = lazy(() => import('./pages/Houses').then((m) => ({ default: m.HousePage })))
const About = lazy(() => import('./pages/About'))
const Favorites = lazy(() => import('./pages/Favorites'))
const NotFound = lazy(() => import('./pages/NotFound'))
function RouteContent() {
  const { t, txt } = useLocale()
  const { pathname } = useLocation()
  useEffect(() => {
    const base = pathname.split('/')[1]
    const labels: Record<string, string> = {
      seasons: t('seasons'),
      characters: t('characters'),
      actors: txt('Актёры', 'Cast'),
      houses: t('houses'),
      about: t('about'),
      favorites: t('favorites'),
      watch: txt('Эпизод', 'Episode'),
    }
    document.title = `${labels[base] ?? txt('Игра престолов', 'Game of Thrones')} — WESTEROS`
  }, [pathname, t, txt])
  return (
    <Suspense
      fallback={
        <div className="route-loading" role="status">
          <span />
          {t('loading')}
        </div>
      }
    >
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="seasons" element={<Seasons />} />
          <Route path="seasons/:seasonNumber" element={<Season />} />
          <Route path="watch/:seasonNumber/:episodeNumber" element={<Watch />} />
          <Route path="characters" element={<Characters />} />
          <Route path="characters/:slug" element={<Character />} />
          <Route path="actors/:slug" element={<Actor />} />
          <Route path="houses" element={<Houses />} />
          <Route path="houses/:slug" element={<House />} />
          <Route path="about" element={<About />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
export default function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter>
        <RouteContent />
      </BrowserRouter>
    </PreferencesProvider>
  )
}
