export type PropertyType = 'Apartment' | 'Villa' | 'Plot' | 'Builder Floor'

export type LocationName = 'Kharar' | 'Mohali' | 'Chandigarh'

export type Property = {
  id: number
  title: string
  location: LocationName
  sector: string
  priceLabel: string
  priceValue: number
  type: PropertyType
  beds: number
  baths: number
  area: string
  possession: string
  highlight: string
  lat: number
  lng: number
}

export type ListingSource = 'live-api' | 'local-fallback'

export type ListingsResponse = {
  properties: Property[]
  source: ListingSource
}
