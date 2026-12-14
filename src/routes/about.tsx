import { createFileRoute } from '@tanstack/react-router'
import { services } from '../data/services'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About Goodway | Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Learn about Goodway and our people-first approach to everyday travel.',
      },
    ],
  }),
  component: About,
})

function About() {
  const { t } = useI18n()
  const featuredRides = services.filter(({ slug }) =>
    ['bike-taxi', 'airport-transfers', 'outstation', 'carpool'].includes(slug),
  )

  return (
    <main className="text-ink">
      <section className="relative overflow-hidden bg-[#f4efe5]">
        <div className="relative mx-auto flex min-h-[410px] max-w-[1180px] flex-col justify-center px-[18px] py-[43px] min-[641px]:min-h-[436px] min-[641px]:px-8 min-[641px]:py-[61px]">
          <p className="mb-[18px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:mb-[18px] min-[641px]:text-[12px]">
            <a className="text-inherit" href="/">{t('HOME')}</a>
            <span className="px-[7px] text-[#b2aea3]">/</span>
            {t('ABOUT US')}
          </p>
          <h1 className="m-0 font-display text-[clamp(54px,15vw,75px)] font-semibold leading-[.93] tracking-[-.075em] min-[641px]:text-[clamp(56px,7vw,83px)]">
            {t('We believe the')}<br /><span className="text-orange">{t('ride matters.')}</span>
          </h1>
          <p className="my-5 max-w-[290px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:my-5 min-[641px]:max-w-[410px] min-[641px]:text-[15px]">
            {t('Goodway is here to make everyday travel feel simpler, more considered and a little more human.')}
          </p>
          <a className="inline-flex min-h-12 w-fit items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-dark" href="/services">
            {t('Meet our rides')} <span aria-hidden="true">↗</span>
          </a>
          <div className="pointer-events-none absolute bottom-[21px] right-[10px] grid h-[140px] w-[140px] rotate-[9deg] place-items-center rounded-full bg-lime text-center font-display text-[17px] font-bold leading-[1.02] text-ink opacity-90 min-[641px]:right-[6%] min-[641px]:top-1/2 min-[641px]:h-[248px] min-[641px]:w-[248px] min-[641px]:-translate-y-[43%] min-[641px]:text-[25px]" aria-hidden="true">
            <span>{t('PEOPLE')}<br />{t('FIRST.')}<br />{t('ALWAYS.')}</span>
            <span className="absolute right-[17px] top-4 text-[19px] text-orange min-[641px]:right-[26px] min-[641px]:top-[33px] min-[641px]:text-[31px]" aria-hidden="true">✳</span>
            <span className="absolute inset-[-10px] rounded-full border border-ink/20 min-[641px]:inset-[-19px]" />
            <span className="absolute inset-[-20px] rounded-full border border-ink/20 min-[641px]:inset-[-39px]" />
          </div>
        </div>
      </section>
      <section className="bg-cream py-[58px] min-[641px]:py-[94px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-2 px-[18px] min-[641px]:grid-cols-[.55fr_1fr] min-[641px]:gap-[8%] min-[641px]:px-8">
          <p className="mt-0 pt-0 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:pt-[10px] min-[641px]:text-[12px]">{t('A BETTER WAY TO MOVE')}</p>
          <div>
            <h2 className="m-0 max-w-[640px] font-display text-[37px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
              {t('Because getting there is part of')} <span className="text-orange">{t('the day.')}</span>
            </h2>
            <p className="mt-5 max-w-[590px] text-[14px] leading-[1.9] text-[#77776e] min-[641px]:text-sm">
              {t('Some days call for a quick ride across town. Others need a little more time, space or planning. We bring different ways to travel together so you can choose what works for you.')}
            </p>
            <p className="mt-3 max-w-[590px] text-[14px] leading-[1.9] text-[#77776e] min-[641px]:text-sm">
              {t('Our goal is straightforward: make it easier to plan a ride, understand your options and feel looked after along the way.')}
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#eeeddf] py-[49px] min-[641px]:py-[72px]" id="safety">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-[18px] gap-y-[26px] px-[18px] min-[641px]:grid-cols-2 min-[641px]:gap-[34px] min-[901px]:grid-cols-[1.25fr_1fr_1fr_1fr] min-[901px]:gap-7 min-[901px]:px-8">
          <div className="col-span-2 min-[901px]:col-span-1">
            <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('WHAT GUIDES US')}</p>
            <h2 className="m-0 font-display text-[31px] font-semibold leading-[1.08] tracking-[-.05em] min-[641px]:text-[34px]">
              {t('Good journeys')}<br /><span className="text-orange">{t('start with care.')}</span>
            </h2>
          </div>
          {[
            ['01', 'People first', 'Travel should feel welcoming, considerate and designed around real people.'],
            ['02', 'Clear by design', 'We believe you should know what you are booking and what to expect.'],
            ['03', 'Safer journeys', 'We put thoughtful safety practices and helpful support at the heart of every ride.'],
          ].map(([number, title, copy]) => (
            <article className="pt-[5px]" key={number}>
              <span className="text-[11px] font-bold text-orange">{number}</span>
              <h3 className="mb-[5px] mt-[15px] font-display text-[15px] font-semibold min-[641px]:mb-[7px] min-[641px]:mt-[25px] min-[641px]:text-[17px]">{t(title)}</h3>
              <p className="m-0 text-[11px] leading-[1.8] text-[#77776e] min-[641px]:text-[12px]">{t(copy)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#fffdec] py-[52px] min-[641px]:py-[78px]">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-[23px] flex flex-col items-start gap-[14px] min-[641px]:mb-[32px] min-[641px]:flex-row min-[641px]:items-end min-[641px]:justify-between">
            <div>
              <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('GOODWAY RIDES')}</p>
              <h2 className="m-0 max-w-[650px] font-display text-[35px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
                {t('Getting there is just the start.')}
              </h2>
            </div>
            <a className="inline-flex min-h-11 items-center gap-[13px] border-b border-[#d6d2c8] pb-1 text-[12px] font-bold transition hover:border-orange hover:text-orange-dark min-[641px]:text-[14px]" href="/services">
              {t('Meet our rides')} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="grid grid-cols-1 gap-[10px] min-[641px]:grid-cols-2 min-[641px]:gap-[14px] min-[1024px]:grid-cols-4">
            {featuredRides.map((ride) => (
              <a
                className="group overflow-hidden rounded-[13px] border border-[#24252210] bg-white shadow-[0_8px_22px_rgba(36,37,34,.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(36,37,34,.12)]"
                href={`/services/${ride.slug}`}
                key={ride.slug}
              >
                <div className="relative aspect-[1.55] overflow-hidden bg-[#77786f]">
                  <img
                    className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    src={ride.image}
                    alt={t(ride.imageAlt)}
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/35 bg-black/20 px-2.5 py-1 text-[9px] font-bold tracking-[.13em] text-white backdrop-blur-sm">
                    {t(ride.eyebrow)}
                  </span>
                </div>
                <div className="p-[16px] min-[641px]:p-[18px]">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="m-0 font-display text-[18px] font-semibold tracking-[-.035em]">{t(ride.title)}</h3>
                    <span className="mt-0.5 text-[17px] text-orange transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                  </div>
                  <p className="mb-0 mt-[7px] text-[12px] leading-[1.7] text-[#77766d]">{t(ride.shortDescription)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1180px] scroll-mt-[78px] px-[18px] py-[48px] min-[641px]:scroll-mt-[78px] min-[641px]:px-8 min-[641px]:py-[70px] min-[641px]:pb-[82px] max-[900px]:scroll-mt-[70px] max-[640px]:scroll-mt-[67px]" id="contact">
        <div className="relative grid gap-5 overflow-hidden rounded-[16px] bg-ink px-[22px] py-[28px] text-white min-[641px]:grid-cols-[1fr_auto] min-[641px]:items-center min-[641px]:gap-8 min-[641px]:px-[38px] min-[641px]:py-[37px]">
          <div className="relative z-[1]">
            <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#c5c6b8] min-[641px]:text-[12px]">{t("LET'S TALK")}</p>
            <h2 className="mb-3 mt-0 font-display text-[34px] font-semibold leading-tight tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
              {t('Have a question?')} <span className="text-lime">{t('We’re here.')}</span>
            </h2>
            <p className="mb-0 max-w-[570px] text-[12px] leading-[1.8] text-white/70 min-[641px]:text-[13px]">{t('For ride, partnership and career questions, choose the right contact option.')}</p>
          </div>
          <a className="relative z-[1] inline-flex min-h-12 w-fit items-center justify-center gap-[18px] rounded-[7px] bg-lime px-[18px] text-[13px] font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white" href="/contact">
            {t('Visit our contact page')} <span aria-hidden="true">↗</span>
          </a>
          <span className="pointer-events-none absolute -right-7 -top-10 text-[150px] leading-none text-white/[.04]" aria-hidden="true">✳</span>
        </div>
      </section>
    </main>
  )
}
