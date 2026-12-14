import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/drive')({
  head: () => ({
    meta: [
      { title: 'Drive with Goodway | Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Explore driving opportunities with Goodway and find a way to make your vehicle work for you.',
      },
    ],
  }),
  component: Drive,
})

const benefits = [
  {
    number: '01',
    title: 'Choose a schedule that suits you',
    copy: 'Explore a driving routine that works around the rest of your day.',
  },
  {
    number: '02',
    title: 'Find trips in your area',
    copy: 'See ride options that match the services and locations you support.',
  },
  {
    number: '03',
    title: 'Get started with clear steps',
    copy: 'Know what information is needed before you begin the onboarding process.',
  },
]

function Drive() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 px-[18px] py-10 min-[641px]:grid-cols-[.9fr_1.1fr] min-[641px]:gap-[7%] min-[641px]:px-8 min-[641px]:py-[64px]">
          <div>
            <p className="mb-4 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('DRIVE WITH GOODWAY')}
            </p>
            <h1 className="m-0 max-w-[550px] font-display text-[clamp(48px,12vw,68px)] font-semibold leading-[.94] tracking-[-.07em] min-[641px]:text-[clamp(55px,6vw,78px)]">
              {t('Make the road')} <span className="text-orange">{t('yours.')}</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[450px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:text-[16px]">
              {t('Explore driving opportunities with Goodway. Choose how you want to take part and learn what getting started involves.')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
                href="/contact"
              >
                {t('Ask about driving')} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-ink/15 px-5 text-sm font-bold text-ink transition-colors hover:border-ink/40"
                href="#how-to-start"
              >
                {t('How it works')} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[24px] bg-[#d8d2c5] min-[641px]:min-h-[420px]">
            <img
              className="absolute inset-0 size-full object-cover"
              src="/images/city-cab.jpg"
              alt={t('A driver getting ready for a city trip.')}
              loading="lazy"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-[#171815]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[.12em]">
              {t('YOUR DAY. YOUR DRIVE.')}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[88px]">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
            {t('A GOOD WAY TO GET STARTED')}
          </p>
          <h2 className="mb-7 mt-0 max-w-[650px] font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:mb-9 min-[641px]:text-[clamp(38px,4vw,48px)]">
            {t('More flexibility. Clearer next steps.')}
          </h2>
          <div className="grid gap-3 min-[641px]:grid-cols-3 min-[641px]:gap-4">
            {benefits.map((benefit) => (
              <article
                className="rounded-[18px] border border-line bg-white p-5 min-[641px]:min-h-[210px] min-[641px]:p-6"
                key={benefit.number}
              >
                <span className="text-[11px] font-bold tracking-[.12em] text-orange">
                  {benefit.number}
                </span>
                <h3 className="mb-2 mt-6 font-display text-[20px] font-semibold leading-[1.2] tracking-[-.04em]">
                  {t(benefit.title)}
                </h3>
                <p className="m-0 text-[13px] leading-[1.7] text-muted">
                  {t(benefit.copy)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-[58px] text-white min-[641px]:py-[78px]" id="how-to-start">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-[18px] min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-10 min-[641px]:px-8">
          <div>
            <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-white/60">
              {t('START A CONVERSATION')}
            </p>
            <h2 className="m-0 max-w-[650px] font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('See if driving with Goodway fits your plans.')}
            </h2>
            <p className="mb-0 mt-4 max-w-[570px] text-[14px] leading-[1.8] text-white/70">
              {t('Tell us a little about yourself and your vehicle. Driver onboarding and ride matching are not connected in this preview.')}
            </p>
          </div>
          <a
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-4 rounded-lg bg-lime px-5 text-sm font-bold text-ink transition-colors hover:bg-white"
            href="/contact"
          >
            {t('Talk to our team')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
