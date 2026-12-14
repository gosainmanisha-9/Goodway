import { createFileRoute } from '@tanstack/react-router'
import { services } from '../data/services'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/services/')({
  head: () => ({
    meta: [
      { title: 'Ride services | Goodway' },
      {
        name: 'description',
        content:
          'Explore Goodway city rides, airport and outstation trips, local delivery, carpooling and business travel.',
      },
    ],
  }),
  component: Services,
})

function Services() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="relative overflow-hidden bg-[#f4efe5]">
        <div className="relative mx-auto flex min-h-[410px] max-w-[1180px] flex-col justify-center px-[18px] py-[43px] min-[641px]:min-h-[436px] min-[641px]:px-8 min-[641px]:py-[61px]">
          <p className="mb-[18px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
            <a href="/">{t('HOME')}</a><span className="px-[7px] text-[#b2aea3]">/</span> {t('SERVICES')}
          </p>
          <h1 className="m-0 font-display text-[clamp(54px,15vw,75px)] font-semibold leading-[.93] tracking-[-.075em] min-[641px]:text-[clamp(56px,7vw,83px)]">
            {t('Every journey')}<br /><span className="text-orange">{t('has its ride.')}</span>
          </h1>
          <p className="my-5 max-w-[290px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:max-w-[410px] min-[641px]:text-[15px]">
            {t('Quick trips, long trips, and all the in-between. Find the service that fits your day.')}
          </p>
          <a className="inline-flex min-h-12 w-fit items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-dark" href="#all-services">
            {t('Explore our rides')} <span aria-hidden="true">↓</span>
          </a>
          <div className="relative mt-8 mb-4 mr-5 ml-auto grid h-[120px] w-[120px] shrink-0 rotate-[9deg] place-items-center rounded-full bg-[#f6a17e] text-center font-display text-[17px] font-bold leading-[1.02] text-white min-[769px]:absolute min-[769px]:mt-0 min-[769px]:mr-0 min-[769px]:mb-0 min-[769px]:ml-0 min-[769px]:bottom-auto min-[769px]:right-[6%] min-[769px]:top-1/2 min-[769px]:h-[248px] min-[769px]:w-[248px] min-[769px]:-translate-y-[43%] min-[769px]:text-[25px]" aria-hidden="true">
            <span>{t('RIDE')}<br />{t('YOUR')}<br />{t('WAY')}</span>
            <span className="absolute right-[17px] top-4 text-[19px] text-ink min-[769px]:right-[26px] min-[769px]:top-[33px] min-[769px]:text-[27px]">↗</span>
            <span className="absolute inset-[-10px] rounded-full border border-ink/20 min-[769px]:inset-[-19px]" />
            <span className="absolute inset-[-20px] rounded-full border border-ink/20 min-[769px]:inset-[-39px]" />
          </div>
        </div>
      </section>
      <section className="scroll-mt-[78px] py-[58px] min-[641px]:scroll-mt-[78px] min-[641px]:py-[94px] max-[900px]:scroll-mt-[70px] max-[640px]:scroll-mt-[67px]" id="all-services">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-[23px] flex flex-col items-start gap-4 min-[641px]:mb-[33px] min-[641px]:flex-row min-[641px]:items-end min-[641px]:justify-between min-[641px]:gap-[25px]">
            <div>
              <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('MADE FOR YOUR EVERYDAY')}</p>
              <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
                {t('Find your kind of')} <span className="text-orange">{t('ride.')}</span>
              </h2>
            </div>
            <p className="mb-0 mt-[-5px] max-w-[300px] text-[14px] leading-[1.7] text-[#88877f] min-[641px]:mb-[5px] min-[641px]:mt-0 min-[641px]:max-w-[255px]">
              {t('Choose a service to see how it works and what to expect.')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-[9px] min-[641px]:gap-[13px] min-[901px]:grid-cols-4">
            {services.map((service, index) => (
              <a
                className={`group relative flex min-h-[257px] flex-col overflow-hidden rounded-xl border border-ink/10 transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(35,34,29,0.08)] min-[641px]:min-h-[295px] min-[901px]:min-h-[318px] ${
                  ['bg-[#eff2df]', 'bg-[#f8e9df]', 'bg-[#e7f0ed]', 'bg-[#f2eddf]'][index % 4]
                }`}
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <img
                  className="h-[100px] w-full bg-[#ded8cb] object-cover min-[641px]:h-[124px] min-[901px]:h-[145px]"
                  src={service.image}
                  alt={t(service.imageAlt)}
                  loading="lazy"
                />
                <span className="absolute right-3 top-3 rounded-full border border-white/50 bg-white/90 px-[9px] py-1.5 text-[10px] font-bold tracking-[.1em] text-ink">0{index + 1}</span>
                <div className="relative flex flex-1 flex-col items-start p-3 pb-[15px] min-[641px]:p-[14px] min-[641px]:pb-[17px] min-[901px]:p-[17px] min-[901px]:px-5 min-[901px]:pb-[19px]">
                  <span className="mb-2 grid h-[30px] w-[30px] place-items-center rounded-[11px] rounded-bl-[4px] bg-white/85 font-display text-lg font-semibold text-orange min-[641px]:mb-[10px] min-[641px]:h-[34px] min-[641px]:w-[34px] min-[641px]:text-xl" aria-hidden="true">{service.icon}</span>
                  <h3 className="mb-1.5 mt-0 font-display text-base font-semibold leading-[1.2] tracking-[-.03em] text-ink min-[641px]:text-lg">{t(service.title)}</h3>
                  <p className="m-0 max-w-[220px] text-[11px] leading-[1.65] text-[#77776e] min-[641px]:text-[12px]">{t(service.shortDescription)}</p>
                  <span className="mt-auto flex w-full justify-between gap-2 pt-[17px] text-[10px] font-bold text-[#5e5e56] min-[641px]:text-[11px]">
                    {t('Discover service')} <span className="text-orange" aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto w-[min(1180px,calc(100%-64px))] py-[68px] pb-[90px] max-[900px]:w-[min(720px,calc(100%-42px))] max-[640px]:w-[calc(100%-36px)] max-[640px]:py-[47px] max-[640px]:pb-[58px]">
        <div className="relative flex min-h-[205px] items-center justify-between gap-[30px] overflow-hidden rounded-[13px] bg-lime px-[54px] py-[38px] max-[640px]:min-h-[230px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[18px] max-[640px]:px-[22px] max-[640px]:py-[25px]">
          <div>
            <p className="mb-[9px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#727b4e] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('NOT SURE WHICH TO PICK?')}</p>
            <h2 className="m-0 font-display text-[39px] font-semibold tracking-[-.055em] max-[640px]:text-[33px]">{t('Start with where you’re going.')}</h2>
            <p className="mb-0 mt-[6px] max-w-[600px] text-[14px] leading-[1.6] text-[#74775f]">{t('Choose a quick city ride for nearby trips, or book a cab for more space, longer journeys and airport travel.')}</p>
          </div>
          <a className="relative z-[1] inline-flex min-h-12 shrink-0 items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-[15px] font-bold text-white transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-orange-dark" href="#all-services">
            {t('Browse all rides')} <span aria-hidden="true">↗</span>
          </a>
          <span className="absolute right-[34%] top-[-36px] text-[170px] text-white/45 max-[640px]:right-[2%] max-[640px]:top-[-22px] max-[640px]:text-[115px]" aria-hidden="true">✳</span>
        </div>
      </section>
    </main>
  )
}
