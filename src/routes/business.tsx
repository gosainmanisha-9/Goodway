import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/business')({
  head: () => ({
    meta: [
      { title: 'Business travel | Goodway' },
      {
        name: 'description',
        content:
          'Explore Goodway ride options for commutes, meetings, airport journeys and team travel.',
      },
    ],
  }),
  component: Business,
})

const useCases = [
  {
    icon: '↗',
    title: 'Everyday commutes',
    copy: 'Give teams a choice of rides for the daily trip to and from work.',
  },
  {
    icon: '⌖',
    title: 'Meetings around town',
    copy: 'Plan point-to-point rides for appointments, clients and site visits.',
  },
  {
    icon: '✳',
    title: 'Airport journeys',
    copy: 'Make airport rides part of a clearer travel plan for your team.',
  },
]

function Business() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 px-[18px] py-10 min-[641px]:grid-cols-[1fr_.95fr] min-[641px]:gap-[8%] min-[641px]:px-8 min-[641px]:py-[64px]">
          <div>
            <p className="mb-4 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('GOODWAY FOR BUSINESS')}
            </p>
            <h1 className="m-0 max-w-[590px] font-display text-[clamp(48px,12vw,68px)] font-semibold leading-[.94] tracking-[-.07em] min-[641px]:text-[clamp(55px,6vw,78px)]">
              {t('Work moves.')} <span className="text-orange">{t('Go well.')}</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[460px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:text-[16px]">
              {t('Explore ride options for the people and plans that keep your business moving—from everyday commutes to trips across town.')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
                href="/contact"
              >
                {t('Talk to our team')} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-ink/15 px-5 text-sm font-bold text-ink transition-colors hover:border-ink/40"
                href="/services/business-travel"
              >
                {t('View business rides')} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[24px] bg-[#d8d2c5] min-[641px]:min-h-[420px]">
            <img
              className="absolute inset-0 size-full object-cover"
              src="/images/business-travel.jpg"
              alt={t('A welcoming workspace ready for the day.')}
              loading="lazy"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-[#171815]/55 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[.12em]">
              {t('TRAVEL, THOUGHTFULLY')}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[88px]">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
            {t('MADE FOR WORK THAT MOVES')}
          </p>
          <h2 className="mb-7 mt-0 max-w-[650px] font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:mb-9 min-[641px]:text-[clamp(38px,4vw,48px)]">
            {t('One less thing to figure out on the way.')}
          </h2>
          <div className="grid gap-3 min-[641px]:grid-cols-3 min-[641px]:gap-4">
            {useCases.map((useCase) => (
              <article
                className="rounded-[18px] border border-line bg-white p-5 min-[641px]:min-h-[205px] min-[641px]:p-6"
                key={useCase.title}
              >
                <span
                  className="grid size-10 place-items-center rounded-[13px] rounded-bl-[4px] bg-[#fff0e8] font-display text-[21px] text-orange"
                  aria-hidden="true"
                >
                  {useCase.icon}
                </span>
                <h3 className="mb-2 mt-5 font-display text-[20px] font-semibold leading-[1.2] tracking-[-.04em]">
                  {t(useCase.title)}
                </h3>
                <p className="m-0 text-[13px] leading-[1.7] text-muted">
                  {t(useCase.copy)}
                </p>
              </article>
            ))}
          </div>
          <p className="mb-0 mt-6 text-[12px] leading-[1.7] text-muted">
            {t('Business travel tools are a preview and need to be connected to your booking and support workflows before launch.')}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-[18px] py-[54px] min-[641px]:px-8 min-[641px]:py-[74px]">
        <div className="flex flex-col gap-5 rounded-[18px] bg-lime p-6 min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-8 min-[641px]:px-9 min-[641px]:py-8">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[.15em] text-[#727b4e]">
              {t('LET’S PLAN THE NEXT TRIP')}
            </p>
            <h2 className="m-0 font-display text-[29px] font-semibold tracking-[-.05em] min-[641px]:text-[35px]">
              {t('Find a ride for your workday.')}
            </h2>
          </div>
          <a
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
            href="/services/business-travel"
          >
            {t('Explore business rides')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
