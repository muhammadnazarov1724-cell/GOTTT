import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Search, Menu, X, Bookmark, EyeOff, Eye, ArrowUpRight } from 'lucide-react'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { BrandMark } from './Sigil'
import SearchDialog from './SearchDialog'
const nav = [
  ['/seasons', 'seasons'],
  ['/characters', 'characters'],
  ['/houses', 'houses'],
  ['/about', 'about'],
] as const
export default function Layout() {
  const { t, txt } = useLocale()
  const { language, setLanguage, hideSpoilers, setHideSpoilers, favorites, storageAvailable } =
    usePreferences()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const location = useLocation()
  useEffect(() => {
    setMenu(false)
    setSearch(false)
    if (location.hash) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      })
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">
        {txt('К содержимому', 'Skip to content')}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label={txt('Вестерос — главная', 'Westeros — home')}>
            <BrandMark />
            <span>
              WESTEROS<small>THE SEVEN KINGDOMS</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label={txt('Основная навигация', 'Main navigation')}>
            {nav.map(([path, key]) => (
              <NavLink key={path} to={path}>
                {t(key)}
              </NavLink>
            ))}
          </nav>
          <div className="header-tools">
            <button
              className="icon-button"
              aria-label={t('search')}
              onClick={() => setSearch(true)}
            >
              <Search size={19} />
            </button>
            <Link
              to="/favorites"
              className="icon-button favorites-link"
              aria-label={t('favorites')}
            >
              <Bookmark size={19} />
              {favorites.length > 0 && <span className="count-dot">{favorites.length}</span>}
            </Link>
            <span className="tool-divider" />
            <div
              className="language-switch"
              aria-label={txt('Язык интерфейса', 'Interface language')}
            >
              <button onClick={() => setLanguage('ru')} aria-pressed={language === 'ru'}>
                RU
              </button>
              <span>/</span>
              <button onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>
                EN
              </button>
            </div>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMenu(!menu)}
              aria-label={txt('Меню', 'Menu')}
              aria-expanded={menu}
              aria-controls="mobile-menu"
            >
              {menu ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label={txt('Мобильная навигация', 'Mobile navigation')}
          >
            <NavLink to="/">{t('home')}</NavLink>
            {nav.map(([path, key]) => (
              <NavLink key={path} to={path}>
                {t(key)}
              </NavLink>
            ))}
            <NavLink to="/favorites">{t('favorites')}</NavLink>
          </nav>
        )}
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <Link to="/" className="brand">
              <BrandMark />
              <span>
                WESTEROS<small>THE SEVEN KINGDOMS</small>
              </span>
            </Link>
            <p>{txt('У каждой истории есть свой дом.', 'Every story has a home.')}</p>
            <button
              className="spoiler-toggle"
              role="switch"
              aria-checked={hideSpoilers}
              onClick={() => setHideSpoilers(!hideSpoilers)}
            >
              {hideSpoilers ? <EyeOff size={16} /> : <Eye size={16} />}
              <span>{t('spoilers')}</span>
              <span className={`switch ${hideSpoilers ? 'on' : ''}`}>
                <span />
              </span>
            </button>
          </div>
          <div className="footer-bottom">
            <p>
              {txt(
                'Неофициальный фанатский проект. Не связан с HBO.',
                'An unofficial fan project. Not affiliated with HBO.',
              )}
              <br />
              {txt(
                'Game of Thrones и связанные названия принадлежат их правообладателям.',
                'Game of Thrones and related names belong to their respective owners.',
              )}
            </p>
            <Link to="/about#sources">
              {txt('Источники и материалы', 'Sources & credits')}
              <ArrowUpRight size={13} />
            </Link>
            <span>© 2026 WESTEROS</span>
          </div>
          {!storageAvailable && (
            <p role="status" className="storage-warning">
              {txt(
                'Хранилище браузера недоступно. Настройки сохраняются только до закрытия страницы.',
                'Browser storage is unavailable. Your settings will last only for this session.',
              )}
            </p>
          )}
        </div>
      </footer>
      {search && <SearchDialog onClose={() => setSearch(false)} />}
    </>
  )
}
