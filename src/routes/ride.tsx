import { createFileRoute } from '@tanstack/react-router'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import type {
  LayerGroup,
  LeafletMouseEvent,
  Map as LeafletMap,
} from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/ride')({
  head: () => ({
    meta: [
      { title: 'Find a ride | Goodway' },
      {
        name: 'description',
        content:
          'Choose a Goodway ride, search for your pickup and destination, and preview the trip on a live map.',
      },
    ],
  }),
  component: RidePage,
})

type GeocodedPlace = {
  label: string
  detail: string
  latitude: number
  longitude: number
}

type RideType = 'Bike taxi' | 'Auto' | 'Cab'
type LocationTarget = 'pickup' | 'destination'
type RouteStatus = 'idle' | 'loading' | 'ready' | 'error'
type RouteCoordinates = [number, number][]

const rideTypes: RideType[] = ['Bike taxi', 'Auto', 'Cab']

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

function parseOsrmRoute(value: unknown): RouteCoordinates {
  if (!isRecord(value) || value.code !== 'Ok' || !Array.isArray(value.routes)) {
    throw new Error('Routing service returned no route.')
  }

  const firstRoute = value.routes[0]
  if (!isRecord(firstRoute) || !isRecord(firstRoute.geometry)) {
    throw new Error('Routing service returned invalid route geometry.')
  }

  const coordinates = firstRoute.geometry.coordinates
  if (!Array.isArray(coordinates) || coordinates.length < 2) {
    throw new Error('Routing service returned an empty route.')
  }

  return coordinates.map((coordinate) => {
    if (
      !Array.isArray(coordinate) ||
      typeof coordinate[0] !== 'number' ||
      typeof coordinate[1] !== 'number' ||
      !Number.isFinite(coordinate[0]) ||
      !Number.isFinite(coordinate[1])
    ) {
      throw new Error('Routing service returned invalid route coordinates.')
    }

    return [coordinate[1], coordinate[0]]
  })
}

async function reverseGeocode(
  latitude: number,
  longitude: number,
): Promise<GeocodedPlace> {
  const url = new URL('https://photon.komoot.io/reverse')
  url.searchParams.set('lat', String(latitude))
  url.searchParams.set('lon', String(longitude))
  url.searchParams.set('lang', 'en')

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Reverse geocoding returned HTTP ${response.status}.`)
  }

  const place = parsePhotonResponse(await response.json())[0]
  if (!place) {
    throw new Error('No address was found for the selected map point.')
  }

  return { ...place, latitude, longitude }
}

function RideTypeIcon({ type }: { type: RideType }) {
  return (
    <svg
      className="size-4 shrink-0"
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

function LocationSearch({
  id,
  label,
  placeholder,
  value,
  selectedPlace,
  onChange,
  onSelect,
  onUseCurrentLocation,
  onRequestMapPick,
  onSearchCity,
  showActions = true,
  t,
}: {
  id: string
  label: string
  placeholder: string
  value: string
  selectedPlace: GeocodedPlace | null
  onChange: (value: string) => void
  onSelect: (place: GeocodedPlace) => void
  onUseCurrentLocation?: () => void
  onRequestMapPick?: () => void
  onSearchCity?: () => void
  showActions?: boolean
  t: (text: string) => string
}) {
  const [suggestions, setSuggestions] = useState<GeocodedPlace[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const listId = `${id}-suggestions`
  const query = value.trim()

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

  function choosePlace(place: GeocodedPlace) {
    onSelect(place)
    setSuggestions([])
    setOpen(false)
    setError('')
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) {
      if (event.key === 'Escape') setOpen(false)
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index - 1 + suggestions.length) % suggestions.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choosePlace(suggestions[activeIndex])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <label className="mb-[6px] block text-[9px] font-bold tracking-[.13em] text-[#85857d]" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="h-[47px] w-full rounded-[8px] border border-transparent bg-[#f5f5f4] py-3 pl-[38px] pr-3 text-[13px] text-ink outline-none transition placeholder:text-[#85857d] focus:border-ink/20 focus:bg-white"
        type="search"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        onChange={(event) => {
          onChange(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
      />
      <span
        className={`absolute left-[14px] top-[35px] size-[10px] ${id === 'pickup' ? 'rounded-full bg-ink' : 'rounded-[2px] bg-orange'}`}
        aria-hidden="true"
      />
      {open &&
        ((showActions && query.length < 3) ||
          query.length >= 3 ||
          loading ||
          error ||
          suggestions.length > 0) && (
        <div
          className="absolute inset-x-0 top-full z-[40] mt-1 max-h-[220px] overflow-y-auto rounded-[9px] border border-[#e6e5e0] bg-white p-1 shadow-[0_12px_30px_rgba(20,24,22,.15)]"
          id={listId}
          role={showActions && query.length < 3 ? 'dialog' : 'listbox'}
        >
          {showActions && query.length < 3 && (
            <div className="border-b border-[#eeece6] pb-1">
              {id === 'pickup' && onUseCurrentLocation && (
                <button
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[7px] border-0 bg-white px-2.5 py-2 text-left transition hover:bg-[#f8f6f1]"
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setOpen(false)
                    onUseCurrentLocation()
                  }}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-white" aria-hidden="true">⌖</span>
                  <span>
                    <span className="block text-[12px] font-semibold text-ink">{t('Allow location access')}</span>
                    <span className="mt-0.5 block text-[10px] text-[#85857d]">{t('It provides your pick-up address')}</span>
                  </span>
                </button>
              )}
              {onRequestMapPick && (
                <button
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[7px] border-0 bg-white px-2.5 py-2 text-left text-[12px] font-semibold text-ink transition hover:bg-[#f8f6f1]"
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setOpen(false)
                    onRequestMapPick()
                  }}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f0f0ee] text-[16px] text-ink" aria-hidden="true">⊕</span>
                  {t('Set location on map')}
                </button>
              )}
              {onSearchCity && (
                <button
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[7px] border-0 bg-white px-2.5 py-2 text-left text-[12px] font-semibold text-ink transition hover:bg-[#f8f6f1]"
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setOpen(false)
                    onSearchCity()
                  }}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f0f0ee] text-[15px] text-ink" aria-hidden="true">◎</span>
                  {t('Search in a different city')}
                </button>
              )}
            </div>
          )}
          {loading && (
            <p className="m-0 px-3 py-2 text-[12px] text-[#85857d]">{t('Searching locations…')}</p>
          )}
          {error && (
            <p className="m-0 px-3 py-2 text-[12px] text-red-700" role="alert">{error}</p>
          )}
          {query.length >= 3 && !loading && !error && suggestions.length === 0 && (
            <p className="m-0 px-3 py-2 text-[12px] text-[#85857d]">{t('No locations found.')}</p>
          )}
          {suggestions.length > 0 && (
            <div role="listbox" aria-label={label}>
              {suggestions.map((place, index) => (
            <button
              className={`block w-full cursor-pointer rounded-[6px] border-0 px-3 py-2 text-left transition ${index === activeIndex ? 'bg-[#f4efe5]' : 'bg-white hover:bg-[#f8f6f1]'}`}
              type="button"
              role="option"
              aria-selected={index === activeIndex}
              key={`${place.label}-${place.latitude}-${place.longitude}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choosePlace(place)}
            >
              <span className="block truncate text-[12px] font-semibold text-ink">{place.label}</span>
              {place.detail && (
                <span className="mt-0.5 block truncate text-[10px] text-[#85857d]">{place.detail}</span>
              )}
            </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function LiveMap({
  pickup,
  destination,
  focusPlace,
  mapPickTarget,
  panelOpen,
  onMapPick,
  onRouteStatusChange,
  t,
}: {
  pickup: GeocodedPlace | null
  destination: GeocodedPlace | null
  focusPlace: GeocodedPlace | null
  mapPickTarget: LocationTarget | null
  panelOpen: boolean
  onMapPick: (latitude: number, longitude: number) => void
  onRouteStatusChange: (status: RouteStatus) => void
  t: (text: string) => string
}) {
  const mapElementRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const markersRef = useRef<LayerGroup | null>(null)
  const leafletRef = useRef<typeof import('leaflet') | null>(null)
  const [ready, setReady] = useState(false)
  const [mapError, setMapError] = useState(false)
  const [routeCoordinates, setRouteCoordinates] = useState<RouteCoordinates>([])

  useEffect(() => {
    let cancelled = false
    let map: LeafletMap | null = null

    void import('leaflet')
      .then((L) => {
        if (cancelled || !mapElementRef.current) return

        leafletRef.current = L
        map = L.map(mapElementRef.current, {
          zoomControl: false,
          scrollWheelZoom: true,
        }).setView([28.8386, 78.7733], 12)

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        }).addTo(map)
        L.control.zoom({ position: 'topright' }).addTo(map)
        markersRef.current = L.layerGroup().addTo(map)
        mapRef.current = map
        setReady(true)
        window.requestAnimationFrame(() => {
          if (!cancelled) map?.invalidateSize()
        })
      })
      .catch((error: unknown) => {
        console.error('Live map could not be initialized.', error)
        if (!cancelled) setMapError(true)
      })

    return () => {
      cancelled = true
      map?.remove()
      mapRef.current = null
      markersRef.current = null
      leafletRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!ready || !map) return

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize({ pan: false })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [panelOpen, ready])

  useEffect(() => {
    if (!pickup || !destination) {
      setRouteCoordinates([])
      onRouteStatusChange('idle')
      return
    }

    const controller = new AbortController()
    let active = true
    setRouteCoordinates([])
    onRouteStatusChange('loading')

    const coordinates = `${pickup.longitude},${pickup.latitude};${destination.longitude},${destination.latitude}`
    const url = new URL(
      `https://router.project-osrm.org/route/v1/driving/${coordinates}`,
    )
    url.searchParams.set('overview', 'full')
    url.searchParams.set('geometries', 'geojson')
    url.searchParams.set('steps', 'false')

    async function loadRoute() {
      let timedOut = false
      let timeout: number | undefined

      try {
        const timeoutRequest = new Promise<never>((_, reject) => {
          timeout = window.setTimeout(() => {
            timedOut = true
            controller.abort()
            reject(new Error('Road route request timed out.'))
          }, 12000)
        })
        const response = await Promise.race([
          fetch(url, { signal: controller.signal }),
          timeoutRequest,
        ])
        if (!response.ok) {
          throw new Error(`Routing service returned HTTP ${response.status}.`)
        }

        const route = parseOsrmRoute(await response.json())
        if (active) {
          setRouteCoordinates(route)
          onRouteStatusChange('ready')
        }
      } catch (routeError) {
        if (!active || (controller.signal.aborted && !timedOut)) return
        console.error(
          timedOut ? 'Road route request timed out.' : 'Road route request failed.',
          routeError,
        )
        setRouteCoordinates([])
        onRouteStatusChange('error')
      } finally {
        if (timeout !== undefined) window.clearTimeout(timeout)
      }
    }

    void loadRoute()
    return () => {
      active = false
      controller.abort()
    }
  }, [pickup, destination, onRouteStatusChange])

  useEffect(() => {
    const map = mapRef.current
    const leaflet = leafletRef.current
    const markers = markersRef.current
    if (!ready || !map || !leaflet || !markers) return

    markers.clearLayers()
    const points: [number, number][] = []

    if (routeCoordinates.length > 1) {
      leaflet
        .polyline(routeCoordinates, {
          color: '#111111',
          weight: 6,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round',
        })
        .addTo(markers)
    }

    if (pickup) {
      const point: [number, number] = [pickup.latitude, pickup.longitude]
      points.push(point)
      leaflet
        .circleMarker(point, {
          radius: 8,
          color: '#ffffff',
          weight: 3,
          fillColor: '#242522',
          fillOpacity: 1,
        })
        .bindTooltip(pickup.label, { direction: 'top' })
        .addTo(markers)
    }

    if (destination) {
      const point: [number, number] = [destination.latitude, destination.longitude]
      points.push(point)
      leaflet
        .circleMarker(point, {
          radius: 8,
          color: '#ffffff',
          weight: 3,
          fillColor: '#f47755',
          fillOpacity: 1,
        })
        .bindTooltip(destination.label, { direction: 'top' })
        .addTo(markers)
    }

    if (routeCoordinates.length > 1) {
      map.fitBounds(leaflet.latLngBounds(routeCoordinates), {
        padding: [70, 70],
        maxZoom: 15,
      })
    } else if (points.length === 2) {
      map.fitBounds(leaflet.latLngBounds(points), {
        padding: [70, 70],
        maxZoom: 14,
      })
    } else if (points.length === 1) {
      map.setView(points[0], 14, { animate: true })
    }
  }, [pickup, destination, ready, routeCoordinates])

  useEffect(() => {
    const map = mapRef.current
    if (!ready || !map || !focusPlace || pickup || destination) return

    map.setView([focusPlace.latitude, focusPlace.longitude], 12, { animate: true })
  }, [focusPlace, pickup, destination, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!ready || !map) return

    const container = map.getContainer()
    container.style.cursor = mapPickTarget ? 'crosshair' : ''
    if (!mapPickTarget) return

    function handleMapClick(event: LeafletMouseEvent) {
      onMapPick(event.latlng.lat, event.latlng.lng)
    }

    map.on('click', handleMapClick)
    return () => {
      map.off('click', handleMapClick)
      container.style.cursor = ''
    }
  }, [mapPickTarget, onMapPick, ready])

  return (
    <div
      className={`absolute inset-y-0 right-0 z-0 bg-[#e6eaed] ${
        panelOpen ? 'left-[356px] max-[760px]:left-0' : 'left-0'
      }`}
    >
      <div
        ref={mapElementRef}
        className="size-full"
        role="application"
        aria-label="Interactive OpenStreetMap"
      />
      {mapError && (
        <div className="absolute inset-0 z-[500] grid place-items-center bg-[#e6eaed] p-6 text-center">
          <p className="max-w-[320px] rounded-xl bg-white p-5 text-sm text-ink shadow-lg">
            {t('The map could not be loaded. Check your connection and try again.')}
          </p>
        </div>
      )}
      <div className="pointer-events-none absolute bottom-5 left-5 z-[400] flex gap-2 rounded-full bg-white/95 px-3 py-2 text-[10px] font-semibold text-ink shadow-md">
        <span className="size-2.5 self-center rounded-full bg-ink" aria-hidden="true" />
        {t('PICKUP')}
        <span className="ml-1 size-2.5 self-center rounded-[2px] bg-orange" aria-hidden="true" />
        {t('DROP-OFF')}
      </div>
    </div>
  )
}

function RidePage() {
  const { t } = useI18n()
  const [rideType, setRideType] = useState<RideType>('Cab')
  const [pickupValue, setPickupValue] = useState('')
  const [destinationValue, setDestinationValue] = useState('')
  const [pickup, setPickup] = useState<GeocodedPlace | null>(null)
  const [destination, setDestination] = useState<GeocodedPlace | null>(null)
  const [focusPlace, setFocusPlace] = useState<GeocodedPlace | null>(null)
  const [mapPickTarget, setMapPickTarget] = useState<LocationTarget | null>(null)
  const [citySearchOpen, setCitySearchOpen] = useState(false)
  const [cityValue, setCityValue] = useState('')
  const [cityPlace, setCityPlace] = useState<GeocodedPlace | null>(null)
  const [routeStatus, setRouteStatus] = useState<RouteStatus>('idle')
  const [locationLoading, setLocationLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showLocationForm, setShowLocationForm] = useState(true)

  useEffect(() => {
    if (pickup && destination) setShowLocationForm(false)
  }, [pickup, destination])

  function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      setMessage(t('Could not access location. Check browser permissions and try again.'))
      return
    }

    setLocationLoading(true)
    setMessage(t('Searching locations…'))
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const place = await reverseGeocode(coords.latitude, coords.longitude)
          setPickupValue(place.label)
          setPickup(place)
          setFocusPlace(null)
          setMapPickTarget(null)
          setMessage('')
        } catch (locationError) {
          console.error('Current location could not be resolved.', locationError)
          setMessage(t('Location search failed. Check your connection and try again.'))
        } finally {
          setLocationLoading(false)
        }
      },
      (locationError) => {
        console.error('Browser location permission failed.', locationError)
        setLocationLoading(false)
        setMessage(t('Could not access location. Check browser permissions and try again.'))
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
    )
  }

  const handleMapPick = useCallback(
    async (latitude: number, longitude: number) => {
      const target = mapPickTarget
      if (!target) return

      setMapPickTarget(null)
      setMessage(t('Searching locations…'))
      try {
        const place = await reverseGeocode(latitude, longitude)
        if (target === 'pickup') {
          setPickupValue(place.label)
          setPickup(place)
        } else {
          setDestinationValue(place.label)
          setDestination(place)
        }
        setFocusPlace(null)
        setMessage('')
      } catch (locationError) {
        console.error('Selected map point could not be resolved.', locationError)
        setMessage(t('Location search failed. Check your connection and try again.'))
      }
    },
    [mapPickTarget, t],
  )

  function openCitySearch() {
    setCitySearchOpen(true)
    setCityValue('')
    setCityPlace(null)
    setMessage('')
    setMapPickTarget(null)
  }

  function selectCity(place: GeocodedPlace) {
    setCityValue(place.label)
    setCityPlace(place)
    setCitySearchOpen(false)
    setFocusPlace(place)
    setPickupValue('')
    setDestinationValue('')
    setPickup(null)
    setDestination(null)
    setMessage('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!pickupValue.trim() || !destinationValue.trim()) {
      setMessage(t('Add your pickup and destination to continue.'))
      return
    }
    if (!pickup || !destination) {
      setMessage(
        t('Select pickup and drop-off locations from the suggestions to continue.'),
      )
      return
    }
    if (routeStatus === 'loading') {
      setMessage(t('Finding a road route…'))
      return
    }
    if (routeStatus !== 'ready') {
      return
    }

    setMessage(
      t(
        'Thanks — your {ride} trip from {pickup} to {destination} is ready to preview. Live booking isn’t connected yet.',
      )
        .replace('{ride}', t(rideType))
        .replace('{pickup}', pickup.label)
        .replace('{destination}', destination.label),
    )
  }

  return (
    <main className="relative h-[calc(100dvh-78px)] min-h-[600px] overflow-hidden bg-white max-[900px]:h-[calc(100dvh-70px)] max-[640px]:h-[calc(100dvh-67px)]">
      <LiveMap
        pickup={pickup}
        destination={destination}
        focusPlace={focusPlace}
        mapPickTarget={mapPickTarget}
        panelOpen={showLocationForm}
        onMapPick={handleMapPick}
        onRouteStatusChange={setRouteStatus}
        t={t}
      />
      {!showLocationForm && (
        <button
          className="absolute left-4 top-4 z-[20] inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#e9e8e3] bg-white px-4 text-[12px] font-semibold text-ink shadow-[0_4px_16px_rgba(20,24,22,.15)] transition hover:bg-[#f8f6f1]"
          type="button"
          aria-label={t('Edit ride locations')}
          onClick={() => setShowLocationForm(true)}
        >
          <span aria-hidden="true">✎</span>
          {t('Edit ride locations')}
        </button>
      )}
      {showLocationForm && (
        <aside className="absolute inset-y-0 left-0 z-[10] w-[356px] overflow-y-auto border-r border-[#e9e8e3] bg-white px-[20px] py-[20px] max-[760px]:inset-y-auto max-[760px]:left-[14px] max-[760px]:right-[14px] max-[760px]:top-[14px] max-[760px]:w-auto max-[760px]:rounded-[13px] max-[760px]:border max-[760px]:px-[15px] max-[760px]:py-[14px] max-[760px]:shadow-[0_8px_28px_rgba(30,34,32,.16)]">
        <div className="mb-5">
          <p className="mb-[7px] text-[9px] font-bold tracking-[.16em] text-[#8c8a7f]">{t('A LITTLE EASIER, EVERY DAY')}</p>
          <h1 className="m-0 font-display text-[25px] font-semibold leading-tight tracking-[-.045em]">
            {t('Where can we take you?')}
          </h1>
        </div>

        <div
          className="mb-[18px] grid grid-cols-3 gap-1 rounded-[9px] bg-[#f3f2ee] p-1"
          role="group"
          aria-label={t('Choose a ride type')}
        >
          {rideTypes.map((type) => (
            <button
              className={`flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[7px] border-0 text-[11px] font-semibold transition ${rideType === type ? 'bg-white text-ink shadow-[0_2px_8px_rgba(0,0,0,.08)]' : 'bg-transparent text-[#77776e] hover:text-ink'}`}
              type="button"
              key={type}
              aria-pressed={rideType === type}
              onClick={() => setRideType(type)}
            >
              <RideTypeIcon type={type} />
              <span>{t(type)}</span>
            </button>
          ))}
        </div>

        {citySearchOpen && (
          <div className="relative z-[3] mb-4 rounded-[9px] border border-[#e6e5e0] bg-white p-3 shadow-[0_5px_16px_rgba(20,24,22,.08)]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-ink">{t('Search in a different city')}</span>
              <button
                className="grid size-7 cursor-pointer place-items-center rounded-full border-0 bg-[#f3f2ee] text-[18px] text-ink"
                type="button"
                aria-label={t('Cancel')}
                onClick={() => setCitySearchOpen(false)}
              >
                ×
              </button>
            </div>
            <LocationSearch
              id="city-search"
              label={t('Search in a different city')}
              placeholder={t('Search in a different city')}
              value={cityValue}
              selectedPlace={cityPlace}
              onChange={(value) => {
                setCityValue(value)
                setCityPlace(null)
              }}
              onSelect={selectCity}
              showActions={false}
              t={t}
            />
          </div>
        )}

        {mapPickTarget && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-[8px] bg-[#f4efe5] px-3 py-2">
            <p className="m-0 text-[11px] leading-[1.5] text-ink" role="status">
              {t('Click the map to set a location.')}
            </p>
            <button
              className="cursor-pointer border-0 bg-transparent px-1 text-[11px] font-bold text-ink underline underline-offset-2"
              type="button"
              onClick={() => setMapPickTarget(null)}
            >
              {t('Cancel')}
            </button>
          </div>
        )}

        <form className="relative" onSubmit={handleSubmit}>
          <div className="relative z-[2]">
            <LocationSearch
              id="pickup"
              label={t('PICKUP')}
              placeholder={t('Where should we pick you up?')}
              value={pickupValue}
              selectedPlace={pickup}
              onChange={(value) => {
                setPickupValue(value)
                setPickup(null)
                setMapPickTarget(null)
                setMessage('')
              }}
              onSelect={(place) => {
                setPickupValue(place.label)
                setPickup(place)
                setMapPickTarget(null)
                setMessage('')
              }}
              onUseCurrentLocation={locationLoading ? undefined : handleUseCurrentLocation}
              onRequestMapPick={() => {
                setCitySearchOpen(false)
                setMapPickTarget('pickup')
                setMessage('')
              }}
              onSearchCity={openCitySearch}
              t={t}
            />
            <div className="ml-[18px] h-[13px] border-l border-dashed border-[#c9c6bc]" aria-hidden="true" />
            <LocationSearch
              id="destination"
              label={t('DROP-OFF')}
              placeholder={t('Where would you like to go?')}
              value={destinationValue}
              selectedPlace={destination}
              onChange={(value) => {
                setDestinationValue(value)
                setDestination(null)
                setMapPickTarget(null)
                setMessage('')
              }}
              onSelect={(place) => {
                setDestinationValue(place.label)
                setDestination(place)
                setMapPickTarget(null)
                setMessage('')
              }}
              onRequestMapPick={() => {
                setCitySearchOpen(false)
                setMapPickTarget('destination')
                setMessage('')
              }}
              onSearchCity={openCitySearch}
              t={t}
            />
          </div>
          <button
            className="mt-[17px] inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-3 rounded-[8px] border-0 bg-ink px-4 text-[13px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-dark"
            type="submit"
          >
            {t('Show me my options')} <span aria-hidden="true">↗</span>
          </button>
          {routeStatus === 'loading' && (
            <p className="mb-0 mt-3 text-[11px] text-[#77776e]" role="status">{t('Finding a road route…')}</p>
          )}
          {routeStatus === 'error' && (
            <p className="mb-0 mt-3 text-[11px] leading-[1.6] text-red-700" role="alert">
              {t('Could not find a road route. Try different locations.')}
            </p>
          )}
          {message && (
            <p className="mb-0 mt-3 rounded-[8px] bg-[#f4efe5] p-3 text-[11px] leading-[1.65] text-[#537143]" role="status">
              {message}
            </p>
          )}
        </form>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#eeece6] pt-3">
          <p className="m-0 text-[10px] leading-[1.6] text-[#85857d]">{t('A few details, then you’re on your way.')}</p>
          <a className="shrink-0 text-[10px] font-semibold text-ink underline decoration-[#d6d2c8] underline-offset-4 hover:text-orange-dark" href="/services/hourly-rentals">
            {t('Hourly rentals')}
          </a>
        </div>
        </aside>
      )}
    </main>
  )
}
