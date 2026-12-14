import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/safety')({
  head: () => ({
    meta: [
      { title: 'Ride safety | Goodway' },
      {
        name: 'description',
        content:
          'A practical guide to feeling prepared before, during and after a ride.',
      },
    ],
  }),
  component: Safety,
})

function Safety() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="overflow-hidden bg-[#f4efe5]">
        <div className="mx-auto grid min-h-[500px] max-w-[1180px] grid-cols-1 items-center gap-[27px] px-[18px] py-[34px] pb-10 min-[641px]:grid-cols-[1fr_.94fr] min-[641px]:gap-[5%] min-[641px]:px-8 min-[641px]:py-12">
          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:mb-[27px]">
              <a href="/">{t('HOME')}</a><span className="px-[7px] text-[#b2aea3]">/</span> {t('SAFETY')}
            </p>
            <p className="mb-[9px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('A LITTLE PREP GOES A LONG WAY')}</p>
            <h1 className="m-0 font-display text-[clamp(49px,14vw,66px)] font-semibold leading-[.98] tracking-[-.07em] min-[641px]:text-[clamp(50px,6vw,70px)]">
              {t('Good journeys')}<br /><span className="text-orange">{t('start with care.')}</span>
            </h1>
            <p className="my-[18px] max-w-[420px] text-sm leading-[1.8] text-muted min-[641px]:mb-[21px]">
              {t('Feeling ready matters. Here are a few simple things to keep in mind whenever you head out.')}
            </p>
            <a className="inline-flex min-h-12 items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-dark" href="#ride-checklist">
              {t('See the ride checklist')} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="relative min-h-[240px] overflow-hidden rounded-[17px] bg-[#77786f] min-[641px]:min-h-[365px]">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src="/images/city-cab.jpg"
              alt={t('A passenger preparing for a car journey.')}
            />
            <span className="absolute inset-x-0 bottom-0 top-[45%] bg-gradient-to-b from-transparent to-black/65" />
            <span className="absolute bottom-5 left-5 text-[10px] font-extrabold tracking-[.14em] text-white">{t('TAKE A MOMENT. GET COMFORTABLE.')}</span>
          </div>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[94px]" id="ride-checklist">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-[23px] flex flex-col items-start gap-4 min-[641px]:mb-[33px] min-[641px]:flex-row min-[641px]:items-end min-[641px]:justify-between min-[641px]:gap-[25px]">
            <div>
              <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('A SIMPLE RIDE CHECKLIST')}</p>
              <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
                {t('Before you go,')} <span className="text-orange">{t('check in.')}</span>
              </h2>
            </div>
            <p className="mb-0 mt-[-5px] max-w-[300px] text-[14px] leading-[1.7] text-[#88877f] min-[641px]:mb-[5px] min-[641px]:mt-0 min-[641px]:max-w-[255px]">
              {t('A few thoughtful habits can help you feel more at ease.')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-[9px] min-[641px]:grid-cols-2 min-[641px]:gap-[14px] min-[901px]:grid-cols-3">
            {[
              ['Before the ride', 'Make sure the pickup point and trip details match your plans.'],
              ['As you set off', 'Follow local road guidance and use the safety equipment available for your ride.'],
              ['Along the way', 'If you feel uncomfortable, ask to stop somewhere safe and contact someone you trust.'],
            ].map(([title, copy], index) => (
              <article className="min-h-[155px] rounded-[11px] border border-line bg-white p-[18px] min-[641px]:min-h-[190px] min-[641px]:p-[23px]" key={title}>
                <span className="text-[12px] font-extrabold tracking-[.1em] text-orange">0{index + 1}</span>
                <h3 className="mb-[7px] mt-[18px] font-display text-lg font-semibold tracking-[-.03em] min-[641px]:mt-[27px]">{t(title)}</h3>
                <p className="m-0 text-[14px] leading-[1.75] text-muted">{t(copy)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-8 text-white min-[641px]:py-[45px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[42px_1fr] items-center gap-3 px-[18px] min-[641px]:grid-cols-[55px_1fr_auto] min-[641px]:gap-5 min-[641px]:px-8">
          <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-lime font-display text-xl font-bold text-ink min-[641px]:h-[46px] min-[641px]:w-[46px] min-[641px]:text-[23px]" aria-hidden="true">!</span>
          <div>
            <p className="mb-[6px] text-[11px] font-bold tracking-[.16em] text-[#b7b6aa]">{t('NEED URGENT HELP?')}</p>
            <h2 className="m-0 font-display text-xl font-semibold tracking-[-.04em] min-[641px]:text-2xl">{t('Your safety comes first.')}</h2>
            <p className="mb-0 mt-[6px] text-[12px] leading-[1.7] text-[#bdbdb4]">{t('If there’s immediate danger, move to a safe place and contact your local emergency services.')}</p>
          </div>
          <a className="col-start-2 mt-[5px] inline-flex min-h-12 w-fit items-center justify-center gap-[22px] rounded-[7px] bg-white px-[19px] text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-lime min-[641px]:col-start-auto min-[641px]:mt-0" href="/services">
            {t('Explore ride options')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-[18px] py-[50px] pb-[60px] text-center min-[641px]:px-8 min-[641px]:py-[72px] min-[641px]:pb-[85px]">
        <p className="mb-[9px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('TAKE THE TIME YOU NEED')}</p>
        <h2 className="mb-[17px] mt-0 font-display text-[33px] font-semibold leading-[1.1] tracking-[-.05em] min-[641px]:text-[clamp(32px,4vw,45px)]">
          {t('A good ride should feel')} <span className="text-orange">{t('right for you.')}</span>
        </h2>
        <a className="inline-flex items-center gap-[13px] border-b border-[#d6d2c8] pb-1.5 text-[12px] font-bold transition hover:border-orange hover:text-orange-dark min-[641px]:text-[14px]" href="/">
          {t('Back to Goodway home')} <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  )
}
