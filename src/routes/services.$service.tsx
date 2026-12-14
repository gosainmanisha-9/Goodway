import { createFileRoute, notFound } from '@tanstack/react-router'
import { services } from '../data/services'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/services/$service')({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.service)
    if (!service) throw notFound()
    return service
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} | Goodway` },
      { name: 'description', content: loaderData.description },
    ],
  }),
  component: ServiceDetail,
})

function ServiceDetail() {
  const { t } = useI18n()
  const service = Route.useLoaderData()
  const isDelivery = service.slug === 'local-delivery'

  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto grid min-h-[515px] max-w-[1180px] grid-cols-1 items-center gap-6 px-[18px] py-[31px] pb-[42px] min-[641px]:grid-cols-[1fr_.9fr] min-[641px]:gap-[5%] min-[641px]:px-8 min-[641px]:py-[47px] min-[641px]:pb-[54px]">
          <div className="relative z-[2]">
            <p className="mb-[22px] text-[9px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:mb-[29px] min-[641px]:text-[10px]">
              <a href="/">{t('HOME')}</a><span className="px-[7px] text-[#b2aea3]">/</span>
              <a href="/services">{t('SERVICES')}</a><span className="px-[7px] text-[#b2aea3]">/</span>
              {t(service.title).toUpperCase()}
            </p>
            <span className="mb-[11px] grid h-[37px] w-[37px] place-items-center rounded-[13px] rounded-bl-[4px] bg-white font-display text-[21px] font-semibold text-orange min-[641px]:mb-[15px] min-[641px]:h-[43px] min-[641px]:w-[43px] min-[641px]:text-[25px]" aria-hidden="true">
              {service.icon}
            </span>
            <p className="mb-2 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t(service.eyebrow)}</p>
            <h1 className="m-0 font-display text-[56px] font-semibold leading-none tracking-[-.07em] min-[641px]:text-[clamp(50px,6vw,72px)]">
              {t(service.title)}<span className="text-orange">.</span>
            </h1>
            <p className="my-[13px] max-w-[370px] text-[14px] leading-[1.85] text-[#76756d] min-[641px]:my-[17px] min-[641px]:max-w-[430px] min-[641px]:text-sm">
              {t(service.description)}
            </p>
            <a className="inline-flex min-h-12 items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-dark" href={isDelivery ? '/contact' : '/ride'}>
              {t(isDelivery ? 'Ask about delivery' : 'Find your ride')} <span aria-hidden="true">↗</span>
            </a>
            <p className="mb-0 mt-[13px] text-[11px] text-[#99968b]">{t('Available in select cities. Check the app for current service availability.')}</p>
          </div>
          <div className="relative grid min-h-[285px] w-full place-items-center overflow-hidden rounded-3xl bg-[#e5e9d1] min-[641px]:min-h-[330px] min-[901px]:min-h-[375px]">
            <img className="absolute inset-0 h-full w-full object-cover" src={service.image} alt={t(service.imageAlt)} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/45" />
            <div className="relative z-[1] flex w-[195px] -rotate-[5deg] flex-col items-start rounded-xl border border-ink/10 bg-white p-[15px] shadow-[0_17px_38px_rgba(54,58,43,0.13)] min-[641px]:w-[222px] min-[641px]:p-[18px]">
              <span className="text-[10px] font-bold tracking-[.14em] text-[#97958c]">{t(isDelivery ? 'YOUR DELIVERY' : 'YOUR RIDE')}</span>
              <span className="my-[11px] grid h-[41px] w-[41px] place-items-center rounded-[12px] rounded-bl-[3px] bg-[#f9e1d7] font-display text-[23px] font-semibold text-orange min-[641px]:my-[15px]">{service.icon}</span>
              <strong className="font-display text-[17px] font-semibold">{t(service.vehicle)}</strong>
              <span className="mt-[15px] flex w-full justify-between border-t border-[#eeece6] pt-3 text-[11px] text-[#85847b]">
                {t('A good way to go')} <b className="text-[15px] text-orange">↗</b>
              </span>
            </div>
            <div className="absolute bottom-[18px] right-[18px] z-[1] text-right font-display text-[11px] font-bold leading-[1.35] tracking-[.12em] text-white">{t('GOODWAY')}<br />{t('ON THE GO')}</div>
          </div>
        </div>
      </section>

      <section className="py-[58px] min-[641px]:py-[94px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[25px] px-[18px] min-[641px]:grid-cols-[.8fr_1fr] min-[641px]:gap-[12%] min-[641px]:px-8">
          <div className="pt-0 min-[641px]:pt-[11px]">
            <p className="mb-[11px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t('A LITTLE MORE ABOUT IT')}</p>
            <h2 className="m-0 max-w-[340px] font-display text-[36px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(34px,4vw,44px)]">
              {t('Made for')} <span className="text-orange">{t('this kind of day.')}</span>
            </h2>
            <p className="mb-0 mt-4 max-w-[330px] text-[14px] leading-[1.8] text-[#77776e]">{t(service.idealFor)}</p>
          </div>
          <div className="border-t border-line">
            {service.highlights.map((highlight, index) => (
              <article className="grid min-h-[62px] grid-cols-[40px_1fr_18px] items-center gap-3 border-b border-line" key={highlight}>
                <span className="text-[11px] font-bold text-[#9a988e]">0{index + 1}</span>
                <p className="text-[14px] text-[#55564e]">{t(highlight)}</p>
                <b className="text-[15px] text-orange" aria-hidden="true">↗</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f0ede5] py-12 pb-[54px] min-[641px]:py-[65px] min-[641px]:pb-20">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-[23px] flex flex-col items-start gap-4 min-[641px]:mb-[25px] min-[641px]:flex-row min-[641px]:items-end min-[641px]:justify-between min-[641px]:gap-[25px]">
            <div>
              <p className="mb-[10px] text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">{t(isDelivery ? 'THREE SIMPLE STEPS' : 'THREE EASY STEPS')}</p>
              <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(32px,4vw,47px)]">
                {t('Ready, set,')} <span className="text-orange">{t(isDelivery ? 'deliver.' : 'ride.')}</span>
              </h2>
            </div>
            <a className="inline-flex items-center gap-[13px] border-b border-[#d6d2c8] pb-1.5 text-[12px] font-bold transition hover:border-orange hover:text-orange-dark min-[641px]:text-[14px]" href="/services">
              {t('See all services')} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="grid grid-cols-1 gap-2 min-[641px]:grid-cols-3 min-[641px]:gap-[13px]">
            {[
              ['01', isDelivery ? 'Plan the pickup' : 'Choose your ride', isDelivery ? 'Add where the item will be collected.' : t('Select {service} for your trip.').replace('{service}', t(service.title).toLowerCase())],
              ['02', 'Add your details', isDelivery ? 'Enter the drop-off location and delivery details.' : 'Enter where you are and where you are headed.'],
              ['03', isDelivery ? 'Review the delivery' : 'Off you go', isDelivery ? 'Check the details before continuing.' : 'Review the trip details, then confirm your ride.'],
            ].map(([number, title, copy]) => (
              <article className="min-h-0 rounded-[9px] border border-ink/10 bg-cream p-4 min-[641px]:min-h-[150px] min-[641px]:p-5" key={number}>
                <span className="text-[11px] font-bold text-orange">{number}</span>
                <h3 className="mb-1.5 mt-[10px] font-display text-[17px] font-semibold tracking-[-.03em] min-[641px]:mb-[6px] min-[641px]:mt-[22px]">{t(title)}</h3>
                <p className="m-0 max-w-[240px] text-[12px] leading-[1.7] text-[#79786f]">{t(copy)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1180px] px-[18px] py-[37px] pb-[52px] min-[641px]:px-8 min-[641px]:py-[57px] min-[641px]:pb-[76px]">
        <div className="flex flex-col items-start gap-5 rounded-[11px] bg-orange p-6 text-white min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-[25px] min-[641px]:px-10 min-[641px]:py-[31px]">
          <div>
            <p className="mb-[7px] text-[11px] font-bold tracking-[.16em] text-white/75">{t(isDelivery ? 'YOUR DELIVERY IS GOING PLACES' : 'YOUR DAY IS GOING PLACES')}</p>
            <h2 className="m-0 font-display text-[30px] font-semibold tracking-[-.05em] min-[641px]:text-[34px]">{t(isDelivery ? 'Let’s get it there.' : 'Let’s get you there.')}</h2>
          </div>
          <a className="inline-flex min-h-12 items-center justify-center gap-[22px] whitespace-nowrap rounded-[7px] bg-white px-[19px] text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-lime" href={isDelivery ? '/services#all-services' : '/#booking'}>
            {t(isDelivery ? 'Explore services' : 'Explore rides')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
