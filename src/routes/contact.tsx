import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact Goodway | Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Get in touch with Goodway about rides, partnerships, careers or general questions.',
      },
    ],
  }),
  component: Contact,
})

const contacts = [
  {
    id: 'rides',
    title: 'Ride questions',
    copy: 'Questions about a ride or service? Send a note to our general enquiries address.',
    email: 'hello@goodway.example',
    subject: 'Ride enquiry',
    action: 'Email Goodway',
  },
  {
    id: 'partnerships',
    title: 'Partnerships',
    copy: 'Tell us about your service, your city and the kind of partnership you have in mind.',
    email: 'partners@goodway.example',
    subject: 'Partnership enquiry',
    action: 'Discuss a partnership',
  },
  {
    id: 'careers',
    title: 'Careers',
    copy: 'Share a little about your experience and the kind of work you would like to explore.',
    email: 'careers@goodway.example',
    subject: 'Careers enquiry',
    action: 'Ask about careers',
  },
]

function Contact() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto max-w-[1180px] px-[18px] py-[58px] min-[641px]:px-8 min-[641px]:py-[90px]">
          <p className="mb-4 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
            {t('CONTACT GOODWAY')}
          </p>
          <h1 className="m-0 max-w-[780px] font-display text-[clamp(48px,12vw,68px)] font-semibold leading-[.94] tracking-[-.07em] min-[641px]:text-[clamp(55px,6vw,78px)]">
            {t('Let’s make a')} <span className="text-orange">{t('good connection.')}</span>
          </h1>
          <p className="mb-0 mt-5 max-w-[610px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:text-[16px]">
            {t('Choose the topic that fits your question and we’ll help you find the right way to get in touch.')}
          </p>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[88px]">
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-7 max-w-[680px] min-[641px]:mb-9">
            <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('HOW CAN WE HELP?')}
            </p>
            <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('Start with the')} <span className="text-orange">{t('right team.')}</span>
            </h2>
          </div>
          <div className="grid gap-3 min-[641px]:grid-cols-2 min-[901px]:grid-cols-3 min-[901px]:gap-4">
            {contacts.map((contact) => (
              <article
                className="flex flex-col items-start rounded-[18px] border border-line bg-white p-5 min-[641px]:min-h-[235px] min-[641px]:p-6"
                id={contact.id}
                key={contact.id}
              >
                <h3 className="mb-2 mt-0 font-display text-[21px] font-semibold tracking-[-.04em]">
                  {t(contact.title)}
                </h3>
                <p className="mb-5 mt-0 text-[13px] leading-[1.7] text-muted">
                  {t(contact.copy)}
                </p>
                <a
                  className="mt-auto inline-flex min-h-11 items-center gap-3 rounded-lg bg-ink px-4 text-[12px] font-bold text-white transition-colors hover:bg-orange-dark"
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`}
                >
                  {t(contact.action)} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <p className="mb-0 mt-6 max-w-[760px] text-[12px] leading-[1.7] text-[#8c8a7f]">
            {t('These example email addresses use the reserved .example domain and are not monitored. Replace them with your official contact details before launch.')}
          </p>
        </div>
      </section>

      <section className="bg-[#eeeddf] py-[48px] min-[641px]:py-[68px]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5 px-[18px] min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-10 min-[641px]:px-8">
          <div>
            <p className="mb-2 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f]">
              {t('NOT SURE WHERE TO START?')}
            </p>
            <h2 className="m-0 font-display text-[29px] font-semibold leading-[1.15] tracking-[-.05em] min-[641px]:text-[36px]">
              {t('Explore the ways to Goodway.')}
            </h2>
          </div>
          <a
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
            href="/services"
          >
            {t('Browse our rides')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
