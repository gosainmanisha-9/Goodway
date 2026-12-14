import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/careers')({
  head: () => ({
    meta: [
      { title: 'Careers at Goodway | Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Explore areas of work at Goodway and find out how to get in touch about future opportunities.',
      },
    ],
  }),
  component: Careers,
})

const teams = [
  {
    number: '01',
    title: 'Product & design',
    copy: 'Make everyday travel simpler through thoughtful digital experiences.',
  },
  {
    number: '02',
    title: 'City operations',
    copy: 'Help shape dependable services around the needs of local communities.',
  },
  {
    number: '03',
    title: 'Customer experience',
    copy: 'Make each question, journey and interaction feel clear and considered.',
  },
  {
    number: '04',
    title: 'Partnerships',
    copy: 'Build good working relationships with the people who move with us.',
  },
]

function Careers() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 px-[18px] py-10 min-[641px]:grid-cols-[1fr_.9fr] min-[641px]:gap-[7%] min-[641px]:px-8 min-[641px]:py-[64px]">
          <div>
            <p className="mb-4 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('CAREERS AT GOODWAY')}
            </p>
            <h1 className="m-0 max-w-[590px] font-display text-[clamp(48px,12vw,68px)] font-semibold leading-[.94] tracking-[-.07em] min-[641px]:text-[clamp(55px,6vw,78px)]">
              {t('Help make the')} <span className="text-orange">{t('next ride better.')}</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[450px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:text-[16px]">
              {t('We’re bringing different ways to travel together. If you care about useful ideas, thoughtful service and people, let’s talk.')}
            </p>
            <a
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
              href="/contact#careers"
            >
              {t('Ask about careers')} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="relative min-h-[250px] overflow-hidden rounded-[24px] bg-[#d8d2c5] min-[641px]:min-h-[360px]">
            <img
              className="absolute inset-0 size-full object-cover"
              src="/images/business-travel.jpg"
              alt={t('A bright, welcoming space ready for a workday.')}
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-[#171815]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[.12em]">
              {t('GOOD WORK, DONE TOGETHER')}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[88px]">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-7 max-w-[680px] min-[641px]:mb-9">
            <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('AREAS OF INTEREST')}
            </p>
            <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('Different skills.')} <span className="text-orange">{t('One direction.')}</span>
            </h2>
            <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">
              {t('These are areas of work, not a list of confirmed openings. Get in touch to share what you do and what kind of role you’re looking for.')}
            </p>
          </div>
          <div className="grid gap-3 min-[641px]:grid-cols-2 min-[901px]:grid-cols-4 min-[901px]:gap-4">
            {teams.map((team) => (
              <article
                className="rounded-[18px] border border-line bg-white p-5 min-[641px]:min-h-[200px] min-[641px]:p-6"
                key={team.number}
              >
                <span className="text-[11px] font-bold tracking-[.12em] text-orange">
                  {team.number}
                </span>
                <h3 className="mb-2 mt-6 font-display text-[20px] font-semibold leading-[1.2] tracking-[-.04em]">
                  {t(team.title)}
                </h3>
                <p className="m-0 text-[13px] leading-[1.7] text-muted">
                  {t(team.copy)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-ink py-[58px] text-white min-[641px]:py-[78px]"
        id="how-to-connect"
      >
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-[18px] min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-10 min-[641px]:px-8">
          <div>
            <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-white/60">
              {t('START A CONVERSATION')}
            </p>
            <h2 className="m-0 max-w-[650px] font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('Bring your perspective to the journey.')}
            </h2>
            <p className="mb-0 mt-4 max-w-[570px] text-[14px] leading-[1.8] text-white/70">
              {t('Share your background and the kind of work you’re interested in. We’ll point you to the right conversation.')}
            </p>
          </div>
          <a
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-4 rounded-lg bg-lime px-5 text-sm font-bold text-ink transition-colors hover:bg-white"
            href="/contact#careers"
          >
            {t('Contact Goodway')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
