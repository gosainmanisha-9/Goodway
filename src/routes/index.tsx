import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type FormEvent } from 'react'
import { services } from '../data/services'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Goodway — Good rides. Good days.' },
      {
        name: 'description',
        content:
          'Find local rides, deliveries, airport transfers, outstation trips and business travel with Goodway.',
      },
    ],
  }),
  component: Home,
})

const serviceCategories = [
  {
    title: 'City rides',
    description: 'A quick, comfortable option for getting around town.',
    imageSlug: 'city-cabs',
    serviceSlugs: ['bike-taxi', 'auto-rickshaw', 'city-cabs'],
  },
  {
    title: 'Planned journeys',
    description: 'Airport trips, time by the hour, or a getaway out of town.',
    imageSlug: 'outstation',
    serviceSlugs: ['airport-transfers', 'outstation', 'hourly-rentals'],
  },
  {
    title: 'More ways to go',
    description: 'Send a local delivery, share a commute or plan work travel.',
    imageSlug: 'carpool',
    serviceSlugs: ['local-delivery', 'carpool', 'business-travel'],
  },
]

const rideTypes = ['Bike taxi', 'Auto', 'Cab'] as const
type RideType = (typeof rideTypes)[number]

const heroBackgrounds = [
  '/images/bike-taxi.jpg',
  '/images/auto-rickshaw.jpg',
  '/images/hourly-rental.jpg',
  '/images/outstation.jpg',
]

type GeocodedPlace = {
  label: string
  detail: string
  latitude: number
  longitude: number
}

const moreWaysToMove = [
  {
    label: 'SEND SOMETHING NEARBY',
    title: 'Local delivery',
    copy: 'Get documents and everyday essentials across town.',
    image: '/images/city-cab.jpg',
    href: '/services/local-delivery',
    action: 'Explore delivery',
  },
  {
    label: 'DRIVE WITH GOODWAY',
    title: 'Make the road yours',
    copy: 'Explore a flexible way to drive with Goodway.',
    image: '/images/bike-taxi.jpg',
    href: '/drive',
    action: 'See driver options',
  },
  {
    label: 'FOR TEAMS',
    title: 'Work trips, made simpler',
    copy: 'Find ride options for commutes, meetings and airport trips.',
    image: '/images/business-travel.jpg',
    href: '/business',
    action: 'Explore business travel',
  },
]

function serviceBySlug(slug: string) {
  const service = services.find((item) => item.slug === slug)
  if (!service) {
    throw new Error(`Unknown ride service: ${slug}`)
  }
  return service
}

function RideTypeIcon({ type }: { type: RideType }) {
  return (
    <svg
      className="size-4 shrink-0 text-orange"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'Bike taxi' ? (
        <>
          <circle cx="6" cy="17" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="m6 17 4-7h4l4 7m-8-7 3 7H9m5-7 2-3h2" />
        </>
      ) : type === 'Auto' ? (
        <>
          <circle cx="6" cy="18" r="2" />
          <circle cx="16.5" cy="18" r="2" />
          <circle cx="21" cy="18" r="1.2" />
          <path d="M4 16v-4l3-5h8l3 5v4H4Zm3-5h11M8 7V5h6v2m4 5h2l1 2v2" />
        </>
      ) : (
        <>
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
          <path d="M3 16v-3l2.5-1 2.5-4h7l3.5 4 2.5 1v3H3Zm5-4h9" />
        </>
      )}
    </svg>
  )
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parsePhotonPlace(value: unknown): GeocodedPlace | null {
  if (!isRecord(value) || !isRecord(value.geometry) || !isRecord(value.properties)) {
    return null
  }

  const coordinates = value.geometry.coordinates
  if (
    !Array.isArray(coordinates) ||
    typeof coordinates[0] !== 'number' ||
    typeof coordinates[1] !== 'number' ||
    !Number.isFinite(coordinates[0]) ||
    !Number.isFinite(coordinates[1])
  ) {
    return null
  }

  const properties = value.properties
  const text = (key: string) =>
    typeof properties[key] === 'string' ? properties[key].trim() : ''
  const street = [text('housenumber'), text('street')].filter(Boolean).join(' ')
  const locality =
    text('suburb') ||
    text('city') ||
    text('town') ||
    text('village') ||
    text('district')
  const label = [
    text('name'),
    street,
    locality,
    text('state'),
    text('postcode'),
    text('country'),
  ]
    .filter(Boolean)
    .filter((part, index, parts) => parts.indexOf(part) === index)
    .join(', ')

  if (!label) return null

  return {
    label,
    detail: [locality, text('state'), text('country')]
      .filter(Boolean)
      .filter((part, index, parts) => parts.indexOf(part) === index)
      .join(' · '),
    longitude: coordinates[0],
    latitude: coordinates[1],
  }
}

function parsePhotonResponse(value: unknown): GeocodedPlace[] {
  if (!isRecord(value) || !Array.isArray(value.features)) {
    throw new Error('Location search returned an invalid response.')
  }
  return value.features
    .map(parsePhotonPlace)
    .filter((place): place is GeocodedPlace => place !== null)
}

function LocationAutocomplete({
  id,
  name,
  title,
  placeholder,
  icon,
  value,
  selectedPlace,
  onValueChange,
  onSelect,
  t,
}: {
  id: string
  name: string
  title: string
  placeholder: string
  icon: 'pickup' | 'dropoff'
  value: string
  selectedPlace: GeocodedPlace | null
  onValueChange: (value: string) => void
  onSelect: (place: GeocodedPlace) => void
  t: (text: string) => string
}) {
  const [suggestions, setSuggestions] = useState<GeocodedPlace[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const query = value.trim()
  const listId = `${id}-suggestions`

  useEffect(() => {
    if (selectedPlace || query.length < 3) {
      setSuggestions([])
      setLoading(false)
      setError('')
      return
    }

    const controller = new AbortController()
    let active = true
    setLoading(true)
    setSuggestions([])
    setError('')

    const timeout = window.setTimeout(async () => {
      try {
        const url = new URL('https://photon.komoot.io/api/')
        url.searchParams.set('q', query)
        url.searchParams.set('limit', '5')
        url.searchParams.set('lat', '20.5937')
        url.searchParams.set('lon', '78.9629')
        url.searchParams.set('lang', 'en')

        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Location search returned HTTP ${response.status}.`)
        }

        const places = parsePhotonResponse(await response.json())
        if (active) {
          setSuggestions(places)
          setActiveIndex(0)
          setOpen(true)
        }
      } catch (searchError) {
        if (controller.signal.aborted) return
        console.error('Location search request failed.', searchError)
        if (active) {
          setError(t('Location search failed. Check your connection and try again.'))
          setSuggestions([])
          setOpen(true)
        }
      } finally {
        if (active) setLoading(false)
      }
    }, 350)

    return () => {
      active = false
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [query, selectedPlace, t])

  const showResults = open && !selectedPlace && query.length >= 3
  const selectPlace = (place: GeocodedPlace) => {
    onSelect(place)
    setOpen(false)
    setActiveIndex(0)
  }

  return (
    <div className="relative">
      <label className="flex min-h-[64px] items-center gap-3 rounded-[10px] border border-[#e9e6de] bg-white px-3 py-2 transition-colors focus-within:border-orange">
        <span
          className={`size-[10px] shrink-0 ${icon === 'pickup'
            ? 'rounded-full border-2 border-orange'
            : 'rounded-[2px] border-2 border-ink'
            }`}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-[9px] font-bold tracking-[.13em] text-[#99978d]">
            {title}
          </span>
          <input
            id={id}
            className="w-full min-w-0 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#aaa99f]"
            name={name}
            placeholder={placeholder}
            value={value}
            required
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showResults}
            aria-controls={listId}
            aria-activedescendant={
              showResults && suggestions[activeIndex]
                ? `${listId}-${activeIndex}`
                : undefined
            }
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 120)}
            onChange={(event) => {
              const nextValue = event.target.value
              onValueChange(nextValue)
              setSuggestions([])
              setError('')
              setLoading(nextValue.trim().length >= 3)
              setOpen(true)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' && suggestions.length > 0) {
                event.preventDefault()
                setActiveIndex((index) =>
                  Math.min(index + 1, suggestions.length - 1),
                )
              } else if (event.key === 'ArrowUp' && suggestions.length > 0) {
                event.preventDefault()
                setActiveIndex((index) => Math.max(index - 1, 0))
              } else if (
                event.key === 'Enter' &&
                showResults &&
                suggestions[activeIndex]
              ) {
                event.preventDefault()
                selectPlace(suggestions[activeIndex])
              } else if (event.key === 'Escape') {
                setOpen(false)
              }
            }}
          />
        </span>
      </label>
      {showResults && (
        <div
          className="absolute inset-x-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_30px_rgba(20,24,22,0.14)]"
        >
          {loading && (
            <p className="m-0 px-4 py-3 text-xs text-muted" role="status">
              {t('Searching locations...')}
            </p>
          )}
          {!loading && error && (
            <p className="m-0 px-4 py-3 text-xs text-red-700" role="alert">
              {error}
            </p>
          )}
          {!loading && !error && suggestions.length === 0 && (
            <p className="m-0 px-4 py-3 text-xs text-muted" role="status">
              {t('No locations found.')}
            </p>
          )}
          {!loading && suggestions.length > 0 && (
            <>
              <ul
                className="m-0 max-h-[220px] list-none overflow-y-auto p-1"
                id={listId}
                role="listbox"
                aria-label={title}
              >
                {suggestions.map((place, index) => (
                  <li key={`${place.latitude},${place.longitude},${place.label}`}>
                    <button
                      className={`flex w-full cursor-pointer flex-col gap-1 rounded-lg border-0 px-3 py-2.5 text-left transition-colors ${index === activeIndex
                        ? 'bg-cream'
                        : 'bg-white hover:bg-cream'
                        }`}
                      type="button"
                      role="option"
                      id={`${listId}-${index}`}
                      aria-selected={index === activeIndex}
                      onPointerDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectPlace(place)}
                    >
                      <span className="text-[13px] font-semibold text-ink">
                        {place.label}
                      </span>
                      {place.detail && (
                        <span className="text-[11px] text-muted">
                          {place.detail}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="m-0 border-t border-line px-3 py-2 text-[10px] text-muted">
                ©{' '}
                <a
                  className="text-muted underline underline-offset-2"
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noreferrer"
                >
                  OpenStreetMap contributors
                </a>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function Home() {
  const { t } = useI18n()
  const [rideType, setRideType] = useState<RideType>('Cab')
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [pickupPlace, setPickupPlace] = useState<GeocodedPlace | null>(null)
  const [destinationPlace, setDestinationPlace] =
    useState<GeocodedPlace | null>(null)
  const [message, setMessage] = useState('')
  const [heroBackgroundIndex, setHeroBackgroundIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const interval = window.setInterval(() => {
      setHeroBackgroundIndex((index) => (index + 1) % heroBackgrounds.length)
    }, 6000)

    return () => window.clearInterval(interval)
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!pickup.trim() || !destination.trim()) {
      setMessage(t('Add your pickup and destination to continue.'))
      return
    }
    if (!pickupPlace || !destinationPlace) {
      setMessage(
        t('Select pickup and drop-off locations from the suggestions to continue.'),
      )
      return
    }

    setMessage(
      t(
        'Thanks — your {ride} trip from {pickup} to {destination} is ready to preview. Live booking isn’t connected yet.',
      )
        .replace('{ride}', t(rideType))
        .replace('{pickup}', pickupPlace.label)
        .replace('{destination}', destinationPlace.label),
    )
  }

  return (
    <main>
      <section className="bg-[#f4efe5]  min-[641px] min-[641px]">
        <div className="relative z-10 isolate mx-auto max-w-full  bg-[#242923] shadow-[0_24px_70px_rgba(36,37,34,.16)] min-[641px]">
          <div
            className="absolute inset-0 overflow-hidden min-[641px]"
            aria-hidden="true"
          >
            {heroBackgrounds.map((image, index) => (
              <img
                className={`absolute inset-0 size-full object-cover object-[56%_center] transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${index === heroBackgroundIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                src={image}
                alt=""
                fetchPriority={index === 0 ? 'high' : 'auto'}
                key={image}
              />
            ))}
            <span
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,24,22,.86)_0%,rgba(20,24,22,.68)_42%,rgba(20,24,22,.22)_100%)] max-[640px]:bg-[linear-gradient(180deg,rgba(20,24,22,.82)_0%,rgba(20,24,22,.54)_42%,rgba(20,24,22,.8)_100%)]"
            />
          </div>

          <div className="relative grid min-h-[630px] grid-cols-[minmax(0,1fr)_minmax(350px,420px)] items-center gap-10 px-[clamp(28px,19.5vw,400px)] py-[58px] max-[1441px]:px-[clamp(32px,calc(71.67vw_-_752px),280px)] max-[900px]:min-h-[600px] max-[900px]:grid-cols-[minmax(0,.9fr)_minmax(320px,1.1fr)] max-[900px]:gap-6 max-[900px]:px-8 max-[800px]:min-h-0 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:px-4 max-[800px]:pb-5 max-[800px]:pt-8 min-[1440px]:min-h-[680px]">
            <div className="max-w-[570px] text-white max-[640px]:pt-2">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-[10px] font-bold tracking-[.16em] text-white/90 backdrop-blur-sm min-[641px]:text-[11px]">
                <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                {t('A LITTLE EASIER, EVERY DAY')}
              </p>
              <h1 className="m-0 font-display text-[clamp(58px,7vw,92px)] font-semibold leading-[.91] tracking-[-.075em] max-[900px]:text-[clamp(52px,7vw,72px)] max-[640px]:text-[clamp(54px,15vw,72px)]">
                {t('Good rides.')}
                <br />
                <span className="text-lime">{t('Good days.')}</span>
              </h1>
              <p className="mb-0 mt-6 max-w-[470px] text-[15px] leading-[1.8] text-white/80 min-[641px]:text-[16px]">
                {t(
                  'Running across town, catching a flight, or planning a day out? Tell us where you’re headed and find a ride that fits.',
                )}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[12px] font-semibold text-white/90">
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-2">{t('City rides')}</span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-2">{t('Airport trips')}</span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-2">{t('Outstation')}</span>
              </div>
              <a
                className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold text-white transition-colors hover:text-lime"
                href="#services"
              >
                {t('Explore all ride options')} <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div
              id="booking"
              className="scroll-mt-24 rounded-[24px] border border-white/70 bg-[#fffefa] p-6 shadow-[0_24px_70px_rgba(0,0,0,.24)] max-[900px]:p-5 max-[640px]:rounded-[20px] max-[640px]:p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="mb-1.5 mt-0 text-[10px] font-bold tracking-[.16em] text-[#8c8a7f]">
                    {t('LET’S FIND YOUR WAY')}
                  </p>
                  <h2 className="m-0 font-display text-[26px] font-semibold leading-[1.08] tracking-[-.045em] min-[641px]:text-[29px]">
                    {t('Where can we take you?')}
                  </h2>
                </div>
                <span className="mt-1 text-[23px] text-orange" aria-hidden="true">✳</span>
              </div>
              <div
                className="my-5 grid grid-cols-3 gap-1.5 rounded-[10px] bg-[#f2f1ec] p-1 max-[640px]:my-4"
                role="group"
                aria-label={t('Choose a ride type')}
              >
                {rideTypes.map((type) => (
                  <button
                    className={`flex min-h-[39px] cursor-pointer items-center justify-center gap-1.5 rounded-[7px] border-0 text-[13px] font-semibold transition max-[640px]:gap-1 max-[640px]:text-[12px] ${rideType === type
                      ? 'bg-white text-ink shadow-[0_2px_7px_rgba(0,0,0,.08)]'
                      : 'bg-transparent text-[#77776e]'
                      }`}
                    key={type}
                    onClick={() => setRideType(type)}
                    type="button"
                    aria-pressed={rideType === type}
                  >
                    <RideTypeIcon type={type} />
                    <span>{t(type)}</span>
                  </button>
                ))}
              </div>
              <form className="relative" onSubmit={handleSubmit}>
                <LocationAutocomplete
                  id="pickup"
                  name="pickup"
                  title={t('PICKUP')}
                  placeholder={t('Where should we pick you up?')}
                  icon="pickup"
                  value={pickup}
                  selectedPlace={pickupPlace}
                  onValueChange={(value) => {
                    setPickup(value)
                    setPickupPlace(null)
                    setMessage('')
                  }}
                  onSelect={(place) => {
                    setPickup(place.label)
                    setPickupPlace(place)
                    setMessage('')
                  }}
                  t={t}
                />
                <div className="ml-[17px] h-[13px] border-l border-dashed border-[#c9c6bc]" aria-hidden="true" />
                <LocationAutocomplete
                  id="destination"
                  name="destination"
                  title={t('DROP-OFF')}
                  placeholder={t('Where would you like to go?')}
                  icon="dropoff"
                  value={destination}
                  selectedPlace={destinationPlace}
                  onValueChange={(value) => {
                    setDestination(value)
                    setDestinationPlace(null)
                    setMessage('')
                  }}
                  onSelect={(place) => {
                    setDestination(place.label)
                    setDestinationPlace(place)
                    setMessage('')
                  }}
                  t={t}
                />
                <input
                  type="hidden"
                  name="pickupLatitude"
                  value={pickupPlace?.latitude ?? ''}
                />
                <input
                  type="hidden"
                  name="pickupLongitude"
                  value={pickupPlace?.longitude ?? ''}
                />
                <input
                  type="hidden"
                  name="destinationLatitude"
                  value={destinationPlace?.latitude ?? ''}
                />
                <input
                  type="hidden"
                  name="destinationLongitude"
                  value={destinationPlace?.longitude ?? ''}
                />
                <button
                  className="mt-3 inline-flex min-h-[49px] w-full items-center justify-center gap-3 rounded-[9px] border-0 bg-ink px-5 text-[14px] font-bold text-white transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-orange-dark"
                  type="submit"
                >
                  {t('Show me my options')} <span aria-hidden="true">↗</span>
                </button>
                {message && (
                  <p className="mb-0 mt-3 text-[13px] leading-[1.6] text-[#537143]" role="status">
                    {message}
                  </p>
                )}
              </form>
              <p className="mb-0 mt-3 text-center text-[10px] text-[#a09f97]">
                {t('A few details, then you’re on your way.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdec] py-[58px] min-[641px]:py-[94px]" id="services">
        <div className="mx-auto w-[calc(100%-36px)] max-w-[1180px] min-[641px]:w-[calc(100%-64px)]">
          <div className="mb-[26px] flex flex-col items-center gap-[13px] text-center min-[641px]:mb-[43px] min-[641px]:gap-4">
            <p className="m-0 rounded-full bg-[#f1f0d9] px-[14px] py-[7px] text-[11px] font-bold text-[#686a4b] min-[641px]:px-[17px] min-[641px]:py-2 min-[641px]:text-[12px]">
              {t('GOODWAY RIDES')}
            </p>
            <h2 className="m-0 max-w-[330px] text-[36px] font-semibold leading-[1.08] tracking-[-.06em] text-[#242522] min-[641px]:max-w-none min-[641px]:text-[clamp(38px,5vw,56px)]">
              {t('One Goodway. Many rides.')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-[10px] min-[641px]:grid-cols-2 min-[641px]:gap-[14px]">
            {serviceCategories.map((category) => {
              const image = serviceBySlug(category.imageSlug)

              return (
                <article
                  className="grid min-h-[205px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-3 rounded-[14px] border border-[#2425220a] bg-white p-[14px] shadow-[0_9px_20px_rgba(48,47,37,0.09)] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_28px_rgba(48,47,37,0.12)] min-[641px]:min-h-[230px] min-[641px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[641px]:p-[17px] min-[901px]:min-h-[250px] min-[901px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] min-[901px]:gap-[18px] min-[901px]:p-[22px]"
                  key={category.title}
                >
                  <div className="relative isolate grid h-[160px] w-full min-w-0 place-items-center bg-[#d7ed78] [clip-path:polygon(0_18%,73%_0,100%_20%,92%_78%,38%_100%,8%_82%)] min-[901px]:h-[185px]">
                    <img
                      className="relative h-[82%] w-[90%] object-cover grayscale contrast-110 mix-blend-multiply [clip-path:polygon(7%_8%,94%_0,100%_75%,79%_100%,6%_90%)]"
                      src={image.image}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="flex min-w-0 self-stretch flex-col items-start py-1">
                    <h3 className="mb-[5px] mt-0 text-[18px] font-semibold leading-[1.15] tracking-[-.045em] text-[#242522] min-[641px]:text-[20px] min-[901px]:mb-[7px] min-[901px]:text-[23px]">
                      {t(category.title)}
                    </h3>
                    <p className="m-0 max-w-[250px] text-[12px] font-semibold leading-[1.55] text-[#66675f] min-[901px]:text-[14px]">
                      {t(category.description)}
                    </p>
                    <ul className="mt-auto grid list-none gap-[7px] p-0 pt-[10px] min-[901px]:gap-[9px] min-[901px]:pt-[17px]">
                      {category.serviceSlugs.map((slug) => {
                        const service = serviceBySlug(slug)

                        return (
                          <li key={service.slug}>
                            <a
                              className="text-[12px] font-bold text-[#242522] transition-colors hover:text-[#dc5530] min-[901px]:text-[14px]"
                              href={`/services/${service.slug}`}
                            >
                              {t(service.title)}
                              <span className="text-[#dc5530]" aria-hidden="true"> ›</span>
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream py-[58px] min-[641px]:py-[88px]">
        <div className="mx-auto w-[calc(100%-36px)] max-w-[1180px] min-[641px]:w-[calc(100%-64px)]">
          <div className="mb-[24px] flex flex-col gap-3 min-[641px]:mb-[34px]">
            <p className="m-0 text-[11px] font-bold tracking-[.16em] text-[#8c8a7f] min-[641px]:text-[12px]">
              {t('MORE WAYS TO GOODWAY')}
            </p>
            <h2 className="m-0 max-w-[620px] font-display text-[35px] font-semibold leading-[1.07] tracking-[-.055em] min-[641px]:text-[clamp(38px,4vw,48px)]">
              {t('Getting there is just the start.')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 min-[641px]:grid-cols-3 min-[641px]:gap-4">
            {moreWaysToMove.map((item) => (
              <a
                className="group relative isolate flex min-h-[255px] flex-col justify-end overflow-hidden rounded-[18px] bg-ink p-5 text-white min-[641px]:min-h-[315px] min-[901px]:p-6"
                href={item.href}
                key={item.title}
              >
                <img
                  className="absolute inset-0 -z-[2] size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={item.image}
                  alt=""
                  loading="lazy"
                />
                <span
                  className="absolute inset-0 -z-[1] bg-gradient-to-t from-[#171815]/90 via-[#171815]/40 to-[#171815]/5"
                  aria-hidden="true"
                />
                <span className="mb-2 text-[9px] font-bold tracking-[.15em] text-white/75">
                  {t(item.label)}
                </span>
                <strong className="font-display text-[23px] font-semibold leading-[1.1] tracking-[-.04em] min-[901px]:text-[27px]">
                  {t(item.title)}
                </strong>
                <span className="mt-2 max-w-[270px] text-[12px] leading-[1.6] text-white/80">
                  {t(item.copy)}
                </span>
                <span className="mt-5 flex items-center justify-between border-t border-white/30 pt-3 text-[11px] font-bold">
                  {t(item.action)}
                  <span className="grid size-8 place-items-center rounded-full border border-white/50 transition-colors group-hover:bg-lime group-hover:text-ink" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eeeddf] py-[94px] max-[640px]:py-[58px]" id="how-it-works">
        <div className="mx-auto w-[min(1180px,calc(100%-64px))] max-[900px]:w-[min(720px,calc(100%-42px))] max-[640px]:w-[calc(100%-36px)]">
          <div className="mb-[33px] flex items-end justify-between gap-[25px] max-[640px]:mb-[23px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-4">
            <div>
              <p className="mb-[10px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#8c8a7f] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('NO BIG PLAN NEEDED')}</p>
              <h2 className="m-0 font-display text-[clamp(32px,4vw,47px)] font-semibold leading-[1.07] tracking-[-.055em] text-ink max-[640px]:text-[35px]">{t('Three little steps.')}<br /><span className="text-orange">{t('Then you’re on your way.')}</span></h2>
            </div>
            <p className="m-0 text-[14px] text-muted">{t('A simple way to get from “where to?” to “I’m here.”')}</p>
          </div>
          <div className="grid grid-cols-3 gap-[14px] max-[640px]:grid-cols-1 max-[640px]:gap-[9px]">
            {[
              ['01', 'Choose what suits you', 'A quick bike ride, a comfy cab, or a car for the day. Pick your pace.'],
              ['02', 'Tell us where you’re going', 'Add your pickup and destination. For a longer trip, share a little more about the plan.'],
              ['03', 'Check the details', 'Take a moment to review the trip before confirming with your ride provider.'],
            ].map(([number, title, copy]) => (
              <article className="relative min-h-[220px] overflow-hidden rounded-xl border border-[rgba(36,37,34,.08)] bg-cream p-[25px] max-[640px]:min-h-[185px] max-[640px]:p-[21px]" key={number}>
                <span className="font-display text-[42px] font-semibold leading-none tracking-[-.08em] text-orange">{number}</span>
                <span className="absolute right-[25px] top-[26px] text-[19px] text-[#aaa99f]" aria-hidden="true">↗</span>
                <h3 className="mb-2 mt-9 max-w-[230px] font-display text-[20px] font-semibold leading-[1.2] tracking-[-.04em] max-[640px]:mt-[25px] max-[640px]:text-[18px]">{t(title)}</h3>
                <p className="m-0 max-w-[280px] text-[14px] leading-[1.75] text-muted">{t(copy)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-[94px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-64px))] max-[900px]:w-[min(720px,calc(100%-42px))] max-[640px]:w-[calc(100%-36px)]">
          <div className="mb-[33px] flex items-end justify-between gap-[25px] max-[640px]:mb-[23px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-4">
            <div>
              <p className="mb-[10px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#8c8a7f] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('FOR THE PLANS THAT MAKE A DAY')}</p>
              <h2 className="m-0 font-display text-[clamp(32px,4vw,47px)] font-semibold leading-[1.07] tracking-[-.055em] text-ink max-[640px]:text-[35px]">{t('Some days call for')} <span className="text-orange">{t('a little more.')}</span></h2>
            </div>
            <a className="inline-flex items-center gap-[13px] whitespace-nowrap border-b border-[#d6d2c8] pb-[6px] text-[14px] font-bold text-ink transition-colors hover:border-orange hover:text-orange-dark max-[640px]:text-[12px]" href="/services">{t('Browse every ride')} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="grid grid-cols-[1.1fr_.9fr] grid-rows-[repeat(2,minmax(185px,1fr))] gap-[14px] max-[640px]:grid-cols-1 max-[640px]:grid-rows-none max-[640px]:gap-[9px]">
            {services
              .filter((service) =>
                ['airport-transfers', 'outstation', 'hourly-rentals'].includes(service.slug),
              )
              .map((service, index) => (
                <a
                  className={`group relative isolate min-h-[190px] overflow-hidden rounded-[13px] bg-[#8d968c] text-white ${index === 0 ? 'row-span-2' : ''} max-[640px]:min-h-[230px] max-[640px]:row-auto ${index === 0 ? 'max-[640px]:min-h-[300px]' : ''}`}
                  href={`/services/${service.slug}`}
                  key={service.slug}
                >
                  <img className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.045]" src={service.image} alt={t(service.imageAlt)} loading="lazy" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,20,19,.02)_10%,rgba(15,20,19,.76)_100%)]" />
                  <span className="absolute bottom-[23px] left-6 right-14 z-[1] flex flex-col items-start gap-[7px] max-[640px]:bottom-[18px] max-[640px]:left-[17px]">
                    <span className="text-[10px] font-extrabold tracking-[.14em]">{t(service.eyebrow)}</span>
                    <strong className="font-display text-[25px] font-semibold leading-[1.1] tracking-[-.04em] max-[640px]:text-[22px]">{t(service.title)}</strong>
                    <span className="max-w-[330px] text-[12px] leading-[1.6] text-white/80">{t(service.shortDescription)}</span>
                  </span>
                  <span className="absolute bottom-6 right-[22px] z-[1] grid h-[34px] w-[34px] place-items-center rounded-full border border-white/55 text-sm transition-colors group-hover:bg-white group-hover:text-ink max-[640px]:bottom-[17px] max-[640px]:right-4" aria-hidden="true">↗</span>
                </a>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-[94px] text-white max-[640px]:py-[58px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-64px))] grid-cols-[1fr_.9fr] items-center gap-[10%] max-[900px]:w-[min(720px,calc(100%-42px))] max-[900px]:gap-[7%] max-[640px]:w-[calc(100%-36px)] max-[640px]:grid-cols-1 max-[640px]:gap-7">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#77786f] max-[640px]:min-h-[255px] after:absolute after:inset-x-0 after:bottom-0 after:top-[45%] after:bg-[linear-gradient(transparent,rgba(15,20,19,.62))] after:content-['']">
            <img
              className="absolute inset-0 block h-full w-full object-cover"
              src="/images/city-cab.jpg"
              alt={t('A passenger getting ready for a city ride.')}
              loading="lazy"
            />
            <span className="absolute bottom-5 left-5 z-[1] text-[10px] font-extrabold tracking-[.14em]">{t('A GOOD RIDE STARTS WITH CARE')}</span>
          </div>
          <div>
            <p className="mb-[18px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#c0c0b4] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('FEEL READY BEFORE YOU GO')}</p>
            <h2 className="m-0 font-display text-[clamp(38px,4.5vw,54px)] font-semibold leading-[1.04] tracking-[-.06em] max-[640px]:text-[41px]">{t('Good journeys')}<br /><span className="text-lime">{t('start with care.')}</span></h2>
            <p className="my-[17px] max-w-[430px] text-[15px] leading-[1.8] text-[#c2c2b9]">{t('Every trip feels better when you know the plan. Take a moment to check your ride details and choose what feels right for you.')}</p>
            <ul className="my-5 mb-[23px] grid list-none gap-[11px] p-0">
              <li className="flex gap-[10px] text-[12px] leading-[1.65] text-[#e2e1d8] before:font-extrabold before:text-lime before:content-['↗']">{t('Review your trip details before you set off.')}</li>
              <li className="flex gap-[10px] text-[12px] leading-[1.65] text-[#e2e1d8] before:font-extrabold before:text-lime before:content-['↗']">{t('Follow local road and seat-belt guidance.')}</li>
              <li className="flex gap-[10px] text-[12px] leading-[1.65] text-[#e2e1d8] before:font-extrabold before:text-lime before:content-['↗']">{t('Let someone you trust know about your plans.')}</li>
            </ul>
            <a className="inline-flex items-center gap-[13px] whitespace-nowrap border-b border-white/40 pb-[6px] text-[14px] font-bold text-white transition-colors hover:border-lime hover:text-lime max-[640px]:text-[12px]" href="/safety">{t('Read our safety guide')} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="bg-[#f0ede5] py-[94px] max-[640px]:py-[58px]" id="faqs">
        <div className="mx-auto grid w-[min(1180px,calc(100%-64px))] grid-cols-[.8fr_1.2fr] gap-[12%] max-[900px]:w-[min(720px,calc(100%-42px))] max-[900px]:gap-[7%] max-[640px]:w-[calc(100%-36px)] max-[640px]:grid-cols-1 max-[640px]:gap-[25px]">
          <div>
            <p className="mb-[18px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#8c8a7f] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('A FEW THINGS YOU MIGHT BE WONDERING')}</p>
            <h2 className="m-0 font-display text-[clamp(34px,4vw,46px)] font-semibold leading-[1.08] tracking-[-.055em] text-ink max-[640px]:text-[36px]">{t('Good questions.')}<br /><span className="text-orange">{t('Clear answers.')}</span></h2>
            <p className="mb-0 mt-4 max-w-[310px] text-[14px] leading-[1.8] text-muted">{t('Still curious? We’d be glad to help once your support details are in place.')}</p>
          </div>
          <div className="border-t border-[#dcd8ce]">
            <details className="border-b border-[#dcd8ce] [&[open]>summary::after]:rotate-45">
              <summary className="relative cursor-pointer list-none py-[19px] pr-[34px] font-display text-[15px] font-semibold leading-[1.4] text-ink marker:hidden after:absolute after:right-1 after:top-[17px] after:text-[22px] after:font-medium after:text-orange after:transition-transform after:content-['+'] [&::-webkit-details-marker]:hidden max-[640px]:text-[14px]">{t('What kinds of rides can I explore?')}</summary>
              <p className="mb-[19px] -mt-1 mr-[30px] max-w-[570px] text-[14px] leading-[1.8] text-muted">{t('Goodway brings together bike taxis, autos, city cabs, airport and outstation trips, hourly rentals, carpools, local deliveries and business travel.')}</p>
            </details>
            <details className="border-b border-[#dcd8ce] [&[open]>summary::after]:rotate-45">
              <summary className="relative cursor-pointer list-none py-[19px] pr-[34px] font-display text-[15px] font-semibold leading-[1.4] text-ink marker:hidden after:absolute after:right-1 after:top-[17px] after:text-[22px] after:font-medium after:text-orange after:transition-transform after:content-['+'] [&::-webkit-details-marker]:hidden max-[640px]:text-[14px]">{t('Can I book a ride or request a delivery?')}</summary>
              <p className="mb-[19px] -mt-1 mr-[30px] max-w-[570px] text-[14px] leading-[1.8] text-muted">{t('Not yet. This website is a front-end preview; the ride form does not send a request to drivers or a delivery partner.')}</p>
            </details>
            <details className="border-b border-[#dcd8ce] [&[open]>summary::after]:rotate-45">
              <summary className="relative cursor-pointer list-none py-[19px] pr-[34px] font-display text-[15px] font-semibold leading-[1.4] text-ink marker:hidden after:absolute after:right-1 after:top-[17px] after:text-[22px] after:font-medium after:text-orange after:transition-transform after:content-['+'] [&::-webkit-details-marker]:hidden max-[640px]:text-[14px]">{t('Are all services available in every city?')}</summary>
              <p className="mb-[19px] -mt-1 mr-[30px] max-w-[570px] text-[14px] leading-[1.8] text-muted">{t('Availability can vary by service and location. Add your live service-area information before accepting bookings.')}</p>
            </details>
            <details className="border-b border-[#dcd8ce] [&[open]>summary::after]:rotate-45">
              <summary className="relative cursor-pointer list-none py-[19px] pr-[34px] font-display text-[15px] font-semibold leading-[1.4] text-ink marker:hidden after:absolute after:right-1 after:top-[17px] after:text-[22px] after:font-medium after:text-orange after:transition-transform after:duration-200 after:content-['+'] [&::-webkit-details-marker]:hidden max-[640px]:text-[14px]">{t('How do I choose the right service?')}</summary>
              <p className="mb-[19px] -mt-1 mr-[30px] max-w-[570px] text-[14px] leading-[1.8] text-muted">{t('Think about the trip first: a quick solo ride, a little extra room, several stops, or a longer journey. Each service page explains what it’s best suited for.')}</p>
            </details>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-64px))] py-[68px] pb-[90px] max-[900px]:w-[min(720px,calc(100%-42px))] max-[640px]:w-[calc(100%-36px)] max-[640px]:py-[47px] max-[640px]:pb-[58px]">
        <div className="relative flex min-h-[205px] items-center justify-between gap-[30px] overflow-hidden rounded-[13px] bg-lime px-[54px] py-[38px] max-[640px]:min-h-[230px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[18px] max-[640px]:px-[22px] max-[640px]:py-[25px]">
          <div>
            <p className="mb-[9px] mt-0 text-[12px] font-bold leading-[1.5] tracking-[.16em] text-[#727b4e] max-[640px]:mb-[13px] max-[640px]:text-[11px]">{t('WHENEVER YOU’RE READY')}</p>
            <h2 className="m-0 font-display text-[39px] font-semibold tracking-[-.055em] max-[640px]:text-[33px]">{t('So, where to?')}</h2>
            <p className="mb-0 mt-[6px] text-[14px] text-[#74775f] max-[640px]:max-w-[230px] max-[640px]:leading-[1.6]">{t('Pick the ride that suits your day. We’ll help with the rest.')}</p>
          </div>
          <a className="relative z-[1] inline-flex min-h-12 items-center justify-center gap-[22px] rounded-[7px] bg-ink px-[19px] text-[15px] font-bold text-white transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-orange-dark" href="/ride">{t('Find your ride')} <span aria-hidden="true">↗</span></a>
          <span className="absolute right-[34%] top-[-36px] text-[170px] text-white/45 max-[640px]:right-[2%] max-[640px]:top-[-22px] max-[640px]:text-[115px]" aria-hidden="true">✳</span>
        </div>
      </section>
    </main>
  )
}
