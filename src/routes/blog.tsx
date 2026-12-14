import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/blog')({
  head: () => ({
    meta: [
      { title: 'Goodway Journal | Stories for the road ahead' },
      {
        name: 'description',
        content:
          'Thoughtful travel tips and practical ideas for everyday journeys with Goodway.',
      },
    ],
  }),
  component: Blog,
})

const stories = [
  {
    id: 'a-calmer-commute',
    category: 'EVERYDAY TRAVEL',
    readTime: '4 MIN READ',
    title: 'A calmer commute starts with a little planning.',
    excerpt:
      'A few small choices can take some of the rush out of getting where you need to be.',
    image: '/images/city-cab.jpg',
    imageAlt: 'A comfortable car ride through the city.',
    paragraphs: [
      'Start with the details that shape your trip: when you need to arrive, where your pickup will be, and how much time you want to leave for the unexpected. A clear plan can make even a familiar route feel easier.',
      'Then choose a ride that fits the day. A quick solo trip, a shared commute and a ride with extra room all call for different things. Check the options and trip details before you set off.',
    ],
  },
  {
    id: 'airport-day',
    category: 'TRAVEL NOTES',
    readTime: '3 MIN READ',
    title: 'Take a little stress out of airport day.',
    excerpt:
      'Think through timing, luggage and pickup details before your journey begins.',
    image: '/images/airport-transfer.jpg',
    imageAlt: 'An airplane flying above the clouds.',
    paragraphs: [
      'Work backwards from your flight time and leave room for traffic, check-in and the unexpected. If you are travelling with other people, agree on the pickup point and make sure everyone has the same plan.',
      'Keep the practical details close at hand: the terminal, the number of bags and the best place to meet. A few minutes of preparation can make the start or end of a trip feel more settled.',
    ],
  },
  {
    id: 'shared-journeys',
    category: 'BETTER TOGETHER',
    readTime: '4 MIN READ',
    title: 'Making a shared commute work for everyone.',
    excerpt:
      'Simple habits help make shared journeys more comfortable and predictable.',
    image: '/images/carpool.jpg',
    imageAlt: 'People setting out together for the day.',
    paragraphs: [
      'A good shared ride starts with clear expectations. Confirm the route and timing, agree on a convenient pickup point, and let the group know if your plans change.',
      'Be considerate of everyone’s time and space. Small courtesies—being ready at pickup and keeping communication simple—can make a regular commute easier for the whole group.',
    ],
  },
]

function Blog() {
  const { t } = useI18n()
  return (
    <main className="text-ink">
      <section className="bg-[#f4efe5]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 px-[18px] py-10 min-[641px]:grid-cols-[1fr_.9fr] min-[641px]:gap-[7%] min-[641px]:px-8 min-[641px]:py-[64px]">
          <div>
            <p className="mb-4 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('THE GOODWAY JOURNAL')}
            </p>
            <h1 className="m-0 max-w-[590px] font-display text-[clamp(48px,12vw,68px)] font-semibold leading-[.94] tracking-[-.07em] min-[641px]:text-[clamp(55px,6vw,78px)]">
              {t('Stories for the')} <span className="text-orange">{t('road ahead.')}</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[450px] text-[14px] leading-[1.8] text-[#77766d] min-[641px]:text-[16px]">
              {t('Practical travel tips, fresh perspectives and little ideas for making every journey feel more considered.')}
            </p>
            <a
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
              href="#latest-stories"
            >
              {t('Explore stories')} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="relative min-h-[250px] overflow-hidden rounded-[24px] bg-[#d8d2c5] min-[641px]:min-h-[360px]">
            <img
              className="absolute inset-0 size-full object-cover"
              src="/images/outstation.jpg"
              alt={t('An open landscape along the way to somewhere new.')}
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-[#171815]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[.12em]">
              {t('A LITTLE INSPIRATION FOR THE WAY')}
            </span>
          </div>
        </div>
      </section>

      <section
        className="bg-cream py-[58px] min-[641px]:py-[88px]"
        id="latest-stories"
      >
        <div className="mx-auto max-w-[1180px] px-[18px] min-[641px]:px-8">
          <div className="mb-7 max-w-[650px] min-[641px]:mb-9">
            <p className="mb-3 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('NOTES FOR YOUR NEXT JOURNEY')}
            </p>
            <h2 className="m-0 font-display text-[35px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('The latest from')} <span className="text-orange">{t('Goodway.')}</span>
            </h2>
          </div>
          <div className="grid gap-4 min-[641px]:grid-cols-2 min-[641px]:gap-5 min-[901px]:grid-cols-3">
            {stories.map((story) => (
              <article
                className="overflow-hidden rounded-[18px] border border-line bg-white"
                key={story.id}
              >
                <img
                  className="h-[180px] w-full bg-[#ded8cb] object-cover min-[641px]:h-[205px]"
                  src={story.image}
                  alt={t(story.imageAlt)}
                  loading="lazy"
                />
                <div className="p-5 min-[641px]:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[.12em] text-[#8c8a7f]">
                    <span>{t(story.category)}</span>
                    <span>{t(story.readTime)}</span>
                  </div>
                  <h3 className="mb-2 mt-0 font-display text-[21px] font-semibold leading-[1.15] tracking-[-.04em]">
                    {t(story.title)}
                  </h3>
                  <p className="m-0 text-[13px] leading-[1.7] text-muted">
                    {t(story.excerpt)}
                  </p>
                  <a
                    className="mt-5 inline-flex items-center gap-3 text-[12px] font-bold text-ink transition-colors hover:text-orange-dark"
                    href={`#${story.id}`}
                  >
                    {t('Read story')} <span className="text-orange" aria-hidden="true">↘</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eeeddf] py-[58px] min-[641px]:py-[82px]">
        <div className="mx-auto grid max-w-[1180px] gap-5 px-[18px] min-[641px]:gap-6 min-[641px]:px-8">
          {stories.map((story) => (
            <article
              className="scroll-mt-[96px] rounded-[18px] bg-white p-5 min-[641px]:p-8"
              id={story.id}
              key={story.id}
            >
              <p className="mb-3 text-[10px] font-bold tracking-[.14em] text-orange">
                {t(story.category)} · {t(story.readTime)}
              </p>
              <h2 className="mb-4 mt-0 max-w-[750px] font-display text-[29px] font-semibold leading-[1.12] tracking-[-.05em] min-[641px]:text-[37px]">
                {t(story.title)}
              </h2>
              <div className="grid max-w-[850px] gap-3 text-[14px] leading-[1.8] text-[#77766d]">
                {story.paragraphs.map((paragraph) => (
                  <p className="m-0" key={paragraph}>
                    {t(paragraph)}
                  </p>
                ))}
              </div>
              <a
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold text-ink hover:text-orange-dark"
                href="#latest-stories"
              >
                {t('Back to stories')} <span aria-hidden="true">↑</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
