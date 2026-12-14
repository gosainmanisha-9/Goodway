import { createFileRoute } from '@tanstack/react-router'
import { services } from '../data/services'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/partner')({
  head: () => ({
    meta: [
      { title: 'Partner with Goodway | Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Explore partnership opportunities with Goodway and help make everyday journeys better for more people.',
      },
    ],
  }),
  component: Partner,
})

const benefits = [
  {
    icon: '◎',
    title: 'Get discovered',
    copy: 'Put your service in front of riders looking for a better way to go.',
  },
  {
    icon: '⌖',
    title: 'Reach new places',
    copy: 'Connect with riders across the areas you serve and the places you want to grow.',
  },
  {
    icon: '✳',
    title: 'Show what makes you special',
    copy: 'Share your vehicles, local knowledge and the care your team brings.',
  },
  {
    icon: '↗',
    title: 'Make booking easy',
    copy: 'Help riders explore your service and find a trip that fits their plans.',
  },
  {
    icon: '✓',
    title: 'Build trust',
    copy: 'Set clear expectations with useful details about your service.',
  },
  {
    icon: '↔',
    title: 'Grow together',
    copy: 'Build a lasting partnership focused on better everyday journeys.',
  },
]

function BenefitList({
  items,
  startIndex = 0,
}: {
  items: typeof benefits
  startIndex?: number
}) {
  const { t } = useI18n()
  return (
    <div className="grid content-center gap-4 min-[1024px]:gap-5">
      {items.map((benefit, index) => (
        <article
          className="flex items-start gap-4 rounded-[20px] border border-[#eeeae2] bg-white p-4 shadow-[0_8px_24px_rgba(36,37,34,.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(36,37,34,.08)] min-[641px]:p-[18px]"
          key={benefit.title}
        >
          <span
            className="grid size-11 shrink-0 place-items-center rounded-[15px] rounded-bl-[5px] bg-[#fff0e8] font-display text-[22px] font-semibold text-orange"
            aria-hidden="true"
          >
            {benefit.icon}
          </span>
          <div>
            <p className="mb-1 text-[10px] font-bold tracking-[.13em] text-[#aaa69b]">
              {t('BENEFIT')} 0{startIndex + index + 1}
            </p>
            <h3 className="mb-1 mt-0 font-display text-[17px] font-semibold leading-[1.2] tracking-[-.035em] min-[641px]:text-[19px]">
              {t(benefit.title)}
            </h3>
            <p className="m-0 text-[13px] leading-[1.65] text-muted min-[641px]:text-[14px]">
              {t(benefit.copy)}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}

function Partner() {
  const { t } = useI18n()
  const cityCab = services.find((service) => service.slug === 'city-cabs')
  if (!cityCab) throw new Error('City cab service image is required on the partner page.')

  return (
    <main className="text-ink">
      <section className="relative overflow-hidden bg-[#f4efe5] px-5 pb-12 pt-16 text-center min-[641px]:px-8 min-[641px]:pb-[70px] min-[641px]:pt-[82px]">
        <span
          className="absolute -left-20 top-8 size-52 rounded-full border border-[#e5ddcb] min-[641px]:size-72"
          aria-hidden="true"
        />
        <span
          className="absolute -right-14 bottom-[-100px] size-60 rounded-full bg-lime/40 min-[641px]:size-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[820px]">
          <p className="mb-4 text-[11px] font-bold tracking-[.18em] text-[#8c8a7f] min-[641px]:text-[12px]">
            {t('GOODWAY PARTNERS')}
          </p>
          <h1 className="m-0 font-display text-[clamp(48px,9vw,76px)] font-semibold leading-[.98] tracking-[-.07em]">
            {t('Partner')} <span className="text-orange">+</span>
          </h1>
          <p className="mx-auto mb-0 mt-5 max-w-[690px] text-[15px] leading-[1.75] text-[#77766d] min-[641px]:text-[17px]">
            {t('Bring your ride service to more people. Join Goodway and help make everyday journeys simpler, friendlier and easier to find.')}
          </p>
        </div>
      </section>

      <section className="bg-cream px-5 py-[54px] min-[641px]:px-8 min-[641px]:py-[78px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-8 text-center min-[641px]:mb-[46px]">
            <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('BETTER, TOGETHER')}
            </p>
            <h2 className="m-0 font-display text-[34px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('Good things happen when we partner.')}
            </h2>
          </div>

          <div className="grid items-center gap-6 min-[641px]:grid-cols-2 min-[641px]:gap-5 min-[1024px]:grid-cols-[1fr_1.05fr_1fr] min-[1024px]:gap-6">
            <div className="order-2 min-[641px]:order-2 min-[1024px]:order-1">
              <BenefitList items={benefits.slice(0, 3)} />
            </div>

            <div className="relative order-1 mx-auto aspect-[4/3] w-full max-w-[570px] overflow-hidden rounded-[28px] bg-[#e6e1d6] shadow-[0_24px_60px_rgba(36,37,34,.14)] min-[641px]:col-span-2 min-[641px]:aspect-[1.55] min-[1024px]:col-span-1 min-[1024px]:order-2 min-[1024px]:aspect-auto min-[1024px]:min-h-[500px]">
              <img
                className="absolute inset-0 size-full object-cover"
                src={cityCab.image}
                alt={t(cityCab.imageAlt)}
                loading="lazy"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-[#171815]/65 via-[#171815]/5 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/90 px-3.5 py-2 text-[10px] font-bold tracking-[.13em] text-ink min-[641px]:left-7 min-[641px]:top-7">
                {t('GOODWAY ON THE GO')}
              </span>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white min-[641px]:bottom-7 min-[641px]:left-7 min-[641px]:right-7">
                <div>
                  <p className="mb-1 text-[10px] font-bold tracking-[.16em] text-white/75">
                    {t('BETTER RIDES, BUILT TOGETHER')}
                  </p>
                  <p className="m-0 font-display text-[23px] font-semibold tracking-[-.04em] min-[641px]:text-[28px]">
                    {t('Your service. More good days.')}
                  </p>
                </div>
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-[20px] text-ink"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>
            </div>

            <div className="order-3 min-[1024px]:order-3">
              <BenefitList items={benefits.slice(3)} startIndex={3} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-64px))] py-[68px] pb-[90px] max-[900px]:w-[min(720px,calc(100%-42px))] max-[640px]:w-[calc(100%-36px)] max-[640px]:py-[47px] max-[640px]:pb-[58px]">
        <div className="relative flex min-h-[205px] items-center justify-between gap-[30px] overflow-hidden rounded-[13px] bg-lime px-[54px] py-[38px] max-[640px]:min-h-[230px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[18px] max-[640px]:px-[22px] max-[640px]:py-[25px]">
          <div>
            <p className="mb-[9px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#727b4e] max-[640px]:mb-[13px] max-[640px]:text-[11px]">
              {t('LET’S BUILD SOMETHING GOOD')}
            </p>
            <h2 className="m-0 font-display text-[39px] font-semibold tracking-[-.055em] max-[640px]:text-[33px]">
              {t('Ready to partner?')}
            </h2>
            <p className="mb-0 mt-[6px] text-[14px] leading-[1.6] text-[#74775f]">
              {t('Tell us about your service and the places you help people go.')}
            </p>
          </div>
          <a
            className="relative z-[1] inline-flex min-h-12 shrink-0 items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-[15px] font-bold text-white transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-orange-dark"
            href="/contact"
          >
            {t('Talk to our team')} <span aria-hidden="true">↗</span>
          </a>
          <span
            className="absolute right-[34%] top-[-36px] text-[170px] text-white/45 max-[640px]:right-[2%] max-[640px]:top-[-22px] max-[640px]:text-[115px]"
            aria-hidden="true"
          >
            ✳
          </span>
        </div>
      </section>
    </main>
  )
}
