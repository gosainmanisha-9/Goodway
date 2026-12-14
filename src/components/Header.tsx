import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { Link } from '@tanstack/react-router'
import { languages, useI18n } from '../i18n'

export default function Header() {
  const { language, setLanguage, t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const moreMenuRef = useRef<HTMLDetailsElement>(null)
  const localeMenuRef = useRef<HTMLDetailsElement>(null)

  function closeMenu() {
    setMenuOpen(false)
    if (moreMenuRef.current) moreMenuRef.current.open = false
    if (localeMenuRef.current) localeMenuRef.current.open = false
  }

  function handleLanguageChange(event: ChangeEvent<HTMLSelectElement>) {
    const selected = languages.find((item) => item.code === event.target.value)
    if (selected) setLanguage(selected.code)
  }

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu()
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleEscape)
      menuToggleRef.current?.focus()
    }
  }, [menuOpen])

  function trapFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab') return

    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]):not([tabindex="-1"]), summary, select',
      ),
    ).filter((element) => {
      const details = element.closest('details')
      return (
        !details ||
        details.open ||
        element.tagName.toLowerCase() === 'summary'
      )
    })
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (!first || !last) return
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const navLinkClass =
    'relative whitespace-nowrap text-[13px] font-semibold text-[#66675f] transition-colors duration-200 hover:text-ink max-[900px]:text-[11px] max-[800px]:w-full max-[800px]:border-b max-[800px]:border-line max-[800px]:px-[2px] max-[800px]:py-4 max-[800px]:text-sm max-[800px]:after:hidden'
  const activeNavLinkClass =
    'text-ink after:absolute after:inset-x-0 after:-bottom-[9px] after:h-[2px] after:bg-orange after:content-[\'\'] max-[800px]:text-orange-dark max-[800px]:after:hidden'

  return (
    <header className="fixed inset-x-0 top-0 z-20 h-[78px] border-b border-[rgba(36,37,34,0.08)] bg-white/95 shadow-[0_3px_20px_rgba(27,31,29,0.035)] backdrop-blur-[16px] max-[900px]:h-[70px] max-[800px]:h-auto max-[800px]:min-h-[67px]">
      <nav
        className="mx-auto flex h-full w-[min(1180px,calc(100%_-_64px))] items-center justify-between gap-6 max-[900px]:w-[min(860px,calc(100%_-_42px))] max-[900px]:gap-3 max-[800px]:relative max-[800px]:w-[calc(100%_-_36px)] max-[800px]:flex-wrap max-[800px]:gap-0 max-[800px]:py-[11px]"
        aria-label={t('Main navigation')}
      >
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-[9px] whitespace-nowrap font-display text-2xl font-extrabold tracking-[-1.4px] text-ink max-[900px]:text-[21px]"
          aria-label={t('Goodway navigation')}
          onClick={closeMenu}
        >
          <span
            className="grid size-[30px] rotate-[-5deg] place-items-center rounded-[10px_10px_10px_3px] bg-orange text-[22px] leading-none tracking-[-2px] text-white max-[800px]:size-[27px] max-[800px]:text-xl"
            aria-hidden="true"
          >
            g
          </span>
          <span>
            goodway<span className="text-orange">.</span>
          </span>
        </Link>

        <button
          ref={menuToggleRef}
          className={`hidden max-[800px]:ml-auto max-[800px]:grid max-[800px]:size-[42px] max-[800px]:place-items-center max-[800px]:rounded-[9px] max-[800px]:border max-[800px]:border-line max-[800px]:bg-cream max-[800px]:cursor-pointer ${
            menuOpen ? 'max-[800px]:invisible' : ''
          }`}
          type="button"
          aria-label={
            menuOpen ? t('Close navigation menu') : t('Open navigation menu')
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="grid w-[19px] gap-[5px]" aria-hidden="true">
            <span className="block h-[2px] rounded-sm bg-ink" />
            <span className="block h-[2px] rounded-sm bg-ink" />
            <span className="block h-[2px] rounded-sm bg-ink" />
          </span>
        </button>

        <div
          className={`flex min-w-0 flex-1 items-center justify-between gap-5 max-[900px]:gap-3 max-[800px]:fixed max-[800px]:inset-0 max-[800px]:z-[100] max-[800px]:block max-[800px]:invisible max-[800px]:opacity-0 max-[800px]:transition-[opacity,visibility] max-[800px]:duration-[240ms] ${
            menuOpen ? 'max-[800px]:visible max-[800px]:opacity-100' : ''
          }`}
          id="primary-navigation"
        >
          <button
            className={`hidden max-[800px]:absolute max-[800px]:inset-0 max-[800px]:block max-[800px]:h-full max-[800px]:w-full max-[800px]:cursor-pointer max-[800px]:border-0 max-[800px]:bg-[rgba(22,25,24,0.46)] max-[800px]:opacity-0 max-[800px]:transition-opacity max-[800px]:duration-[240ms] ${
              menuOpen ? 'max-[800px]:opacity-100' : ''
            }`}
            type="button"
            aria-label={t('Close navigation menu')}
            tabIndex={-1}
            onClick={closeMenu}
          />
          <div
            className={`relative flex min-w-0 flex-1 items-center justify-center gap-[clamp(16px,2vw,28px)] max-[900px]:gap-3 max-[800px]:absolute max-[800px]:inset-y-0 max-[800px]:left-0 max-[800px]:flex max-[800px]:h-[100dvh] max-[800px]:w-[min(380px,90vw)] max-[800px]:-translate-x-[103%] max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:justify-start max-[800px]:gap-0 max-[800px]:overflow-y-auto max-[800px]:bg-cream max-[800px]:p-[25px_22px_22px] max-[800px]:shadow-[16px_0_45px_rgba(20,24,22,0.15)] max-[800px]:transition-transform max-[800px]:duration-[280ms] max-[800px]:ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
              menuOpen ? 'max-[800px]:translate-x-0' : ''
            }`}
            role={menuOpen ? 'dialog' : undefined}
            aria-modal={menuOpen || undefined}
            aria-label={t('Goodway navigation')}
            onKeyDown={menuOpen ? trapFocus : undefined}
          >
            <div className="hidden max-[800px]:mb-7 max-[800px]:flex max-[800px]:items-center max-[800px]:justify-between">
              <span className="font-display text-[19px] font-extrabold tracking-[-0.06em] text-ink">
                goodway<span className="text-orange">.</span>
              </span>
              <button
                ref={closeButtonRef}
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-white text-2xl leading-none"
                type="button"
                aria-label={t('Close navigation menu')}
                onClick={closeMenu}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <Link
              to="/services"
              className={navLinkClass}
              activeProps={{ className: `${navLinkClass} ${activeNavLinkClass}` }}
              onClick={closeMenu}
            >
              {t('Rides')}
            </Link>
            <a
              href="/services/local-delivery"
              className={navLinkClass}
              onClick={closeMenu}
            >
              {t('Delivery')}
            </a>
            <Link
              to="/drive"
              className={navLinkClass}
              activeProps={{ className: `${navLinkClass} ${activeNavLinkClass}` }}
              onClick={closeMenu}
            >
              {t('Drive')}
            </Link>
            <Link
              to="/business"
              className={navLinkClass}
              activeProps={{ className: `${navLinkClass} ${activeNavLinkClass}` }}
              onClick={closeMenu}
            >
              {t('Business')}
            </Link>
            <details ref={moreMenuRef} className="group relative max-[800px]:w-full">
              <summary
                className={`${navLinkClass} flex cursor-pointer list-none items-center gap-1 outline-none`}
              >
                {t('More')}
                <span
                  className="text-[11px] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                >
                  ▾
                </span>
              </summary>
              <div className="absolute left-0 top-full z-[30] mt-3 flex min-w-[190px] flex-col rounded-xl border border-line bg-white p-2 shadow-[0_12px_30px_rgba(20,24,22,0.12)] max-[800px]:static max-[800px]:mt-0 max-[800px]:min-w-0 max-[800px]:rounded-none max-[800px]:border-0 max-[800px]:bg-transparent max-[800px]:p-0 max-[800px]:shadow-none">
                <Link
                  to="/safety"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:border-b max-[800px]:border-line max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('Safety')}
                </Link>
                <Link
                  to="/about"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:border-b max-[800px]:border-line max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('About us')}
                </Link>
                <Link
                  to="/partner"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('Partner with us')}
                </Link>
                <a
                  href="/blog"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:border-t max-[800px]:border-line max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('Blog')}
                </a>
                <a
                  href="/careers"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('Careers')}
                </a>
                <a
                  href="/contact"
                  className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#66675f] transition-colors hover:bg-cream hover:text-ink max-[800px]:rounded-none max-[800px]:px-[14px] max-[800px]:py-3"
                  onClick={closeMenu}
                >
                  {t('Contact')}
                </a>
              </div>
            </details>

            <p className="hidden max-[800px]:mb-4 max-[800px]:mt-6 max-[800px]:block max-[800px]:max-w-[280px] max-[800px]:text-sm max-[800px]:leading-[1.7] max-[800px]:text-muted">
              {t(
                'Wherever the day takes you, we’ll help you find a good way there.',
              )}
            </p>

            <div className="flex shrink-0 items-center gap-2 max-[800px]:mt-auto max-[800px]:w-full max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:pt-6">
              <details
                ref={localeMenuRef}
                className="group relative max-[800px]:w-full"
              >
                <summary
                  aria-label={`${t('Language')}: ${language.toUpperCase()}`}
                  className="flex min-h-[40px] cursor-pointer list-none items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#292929] max-[900px]:px-3 max-[800px]:min-h-[45px] max-[800px]:w-full max-[800px]:justify-between max-[800px]:px-4 max-[800px]:text-sm"
                >
                  <svg
                    className="size-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                  <span>{language.toUpperCase()}</span>
                </summary>
                <div className="absolute right-0 top-full z-[40] mt-2 grid w-[250px] gap-3 rounded-xl border border-line bg-white p-4 shadow-[0_12px_30px_rgba(20,24,22,0.14)] max-[800px]:static max-[800px]:mt-2 max-[800px]:w-full max-[800px]:shadow-none">
                  <label className="grid gap-1.5 text-xs font-semibold text-muted">
                    {t('Language')}
                    <select
                      className="min-h-10 rounded-lg border border-line bg-white px-3 text-sm text-ink"
                      value={language}
                      onChange={handleLanguageChange}
                    >
                      {languages.map(({ code, label }) => (
                        <option key={code} value={code}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="m-0 text-[11px] leading-relaxed text-muted">
                    {t('Choose your preferred language')}
                  </p>
                </div>
              </details>
              <a
                href="/login"
                className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-[#111111] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#292929] max-[900px]:px-3 max-[900px]:text-[11px] max-[800px]:min-h-[47px] max-[800px]:w-full max-[800px]:text-sm"
                onClick={closeMenu}
              >
                {t('Log in')}
              </a>
              <a
                href="/register"
                className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full border border-[#e5e5e5] bg-white px-4 text-[12px] font-bold text-[#111111] transition-colors hover:bg-[#f5f5f5] max-[900px]:px-3 max-[900px]:text-[11px] max-[800px]:min-h-[47px] max-[800px]:w-full max-[800px]:text-sm"
                onClick={closeMenu}
              >
                {t('Sign up')}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
