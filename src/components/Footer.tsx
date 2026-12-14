import { services } from '../data/services'
import { useI18n } from '../i18n'

export default function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  const wrapClass =
    'mx-auto w-[min(1180px,calc(100%_-_64px))] max-[900px]:w-[min(720px,calc(100%_-_42px))] max-[640px]:w-[calc(100%_-_36px)]'
  const columnClass =
    'flex flex-col items-start gap-3 [&_h2]:mb-1 [&_h2]:text-[10px] [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-[0.16em] [&_h2]:text-white/45 [&_a]:text-[12px] [&_a]:leading-[1.5] [&_a]:text-white/75 [&_a]:transition-colors [&_a:hover]:text-[#f6a17e]'

  return (
    <footer className="bg-black text-white">
      <div
        className={`${wrapClass} grid grid-cols-4 gap-x-6 gap-y-10 py-[54px] min-[1101px]:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] min-[1101px]:gap-[30px] min-[1101px]:py-[64px] max-[640px]:grid-cols-2 max-[640px]:gap-x-[18px] max-[640px]:gap-y-8 max-[640px]:py-[42px]`}
      >
        <div className="col-span-4 max-[640px]:col-span-2 min-[1101px]:col-span-1">
          <a
            href="/"
            className="inline-flex items-center gap-[9px] whitespace-nowrap font-display text-2xl font-extrabold tracking-[-1.4px] text-white transition-colors hover:text-white max-[900px]:text-[21px]"
          >
            <span
              className="grid size-[30px] rotate-[-5deg] place-items-center rounded-[10px_10px_10px_3px] bg-orange text-[22px] leading-none tracking-[-2px] text-white max-[640px]:size-[27px] max-[640px]:text-xl"
              aria-hidden="true"
            >
              g
            </span>
            <span>
              goodway<span className="text-orange">.</span>
            </span>
          </a>
          <p className="mb-0 mt-[14px] text-[14px] leading-[1.7] text-white/55 max-[640px]:mt-2">
            {t('Every journey deserves')}
            <br />
            {t('a good way to go.')}
          </p>
          <span
            className="mt-5 block text-[10px] font-bold tracking-[.15em] text-white/35"
          >
            {t('MADE FOR THE WAY INDIA MOVES')}
          </span>
        </div>

        <div className={columnClass}>
          <h2>{t('Explore')}</h2>
          <a href="/">{t('Home')}</a>
          <a href="/services">{t('All services')}</a>
          <a href="/drive">{t('Drive with Goodway')}</a>
          <a href="/business">{t('For business')}</a>
        </div>

        <div className={columnClass}>
          <h2>{t('Our rides')}</h2>
          {services.slice(0, 5).map((service) => (
            <a href={`/services/${service.slug}`} key={service.slug}>
              {t(service.title)}
            </a>
          ))}
        </div>

        <div className={columnClass}>
          <h2>{t('More ways to go')}</h2>
          {services.slice(5).map((service) => (
            <a href={`/services/${service.slug}`} key={service.slug}>
              {t(service.title)}
            </a>
          ))}
          <a href="/about#safety">{t('Our values')}</a>
        </div>

        <div className={columnClass}>
          <h2>{t('Company')}</h2>
          <a href="/about">{t('About us')}</a>
          <a href="/safety">{t('Ride safety')}</a>
          <a href="/partner">{t('Partner with us')}</a>
          <a href="/blog">{t('Blog')}</a>
          <a href="/careers">{t('Careers')}</a>
          <a href="/contact">{t('Contact')}</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={`${wrapClass} flex items-center justify-between gap-5 py-[17px] text-[11px] text-white/45 max-[640px]:flex-wrap max-[640px]:gap-x-[14px] max-[640px]:gap-y-2 max-[640px]:text-[10px]`}
        >
          <span>
            © {year} Goodway Mobility. {t('All rights reserved.')}
          </span>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-[#f6a17e]"
          >
            {t('Get in touch')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
