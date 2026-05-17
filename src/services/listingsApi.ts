import { ListingsResponse, Property } from '../types/property'

const localEndpoint = '/properties.json'

function normalizeLiveRecord(record: Record<string, unknown>, index: number): Property | null {
  const id = typeof record.id === 'number' ? record.id : index + 1
  const title = typeof record.title === 'string' ? record.title : null
  const location = typeof record.location === 'string' ? record.location : null

  if (!title || !location) {
    return null
  }

  const normalizedLocation =
    location.includes('Kharar') ? 'Kharar' : location.includes('Mohali') ? 'Mohali' : 'Chandigarh'

  return {
    id,
    title,
    location: normalizedLocation,
    sector: typeof record.sector === 'string' ? record.sector : 'Locality unavailable',
    priceLabel: typeof record.priceLabel === 'string' ? record.priceLabel : 'Price on request',
    priceValue: typeof record.priceValue === 'number' ? record.priceValue : 999,
    type: record.type === 'Plot' || record.type === 'Villa' || record.type === 'Builder Floor' ? record.type : 'Apartment',
    beds: typeof record.beds === 'number' ? record.beds : 0,
    baths: typeof record.baths === 'number' ? record.baths : 0,
    area: typeof record.area === 'string' ? record.area : 'Area unavailable',
    possession: typeof record.possession === 'string' ? record.possession : 'Status unavailable',
    highlight: typeof record.highlight === 'string' ? record.highlight : 'No additional highlight available.',
    lat: typeof record.lat === 'number' ? record.lat : 30.7046,
    lng: typeof record.lng === 'number' ? record.lng : 76.7179,
  }
}

async function fetchLocalListings(): Promise<Property[]> {
  const fallbackResponse = await fetch(localEndpoint)

  if (!fallbackResponse.ok) {
    throw new Error('Unable to load property listings')
  }

  return (await fallbackResponse.json()) as Property[]
}

export async function fetchListings(): Promise<ListingsResponse> {
  const liveApiUrl = import.meta.env.VITE_LISTINGS_API_URL as string | undefined
  const apiKey = import.meta.env.VITE_LISTINGS_API_KEY as string | undefined
  const apiKeyHeader = (import.meta.env.VITE_LISTINGS_API_KEY_HEADER as string | undefined) ?? 'x-api-key'

  if (!liveApiUrl) {
    const properties = await fetchLocalListings()
    return { properties, source: 'local-fallback' }
  }

  try {
    const headers: Record<string, string> = {}

    if (apiKey) {
      headers[apiKeyHeader] = apiKey
    }

    const liveResponse = await fetch(liveApiUrl, { headers })

    if (!liveResponse.ok) {
      throw new Error('Live API request failed')
    }

    const payload = (await liveResponse.json()) as { listings?: Record<string, unknown>[] } | Record<string, unknown>[]
    const rawListings = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.listings)
        ? payload.listings
        : []

    const properties = rawListings
      .map((record, index) => normalizeLiveRecord(record, index))
      .filter((record): record is Property => record !== null)

    if (properties.length === 0) {
      throw new Error('Live API returned no usable listings')
    }

    return { properties, source: 'live-api' }
  } catch {
    const properties = await fetchLocalListings()
    return { properties, source: 'local-fallback' }
  }
}
