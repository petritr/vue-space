export type GalaxyIcon = 'sun' | 'black-hole' | 'star' | 'nebula' | 'cluster' | 'planets'

export interface GalaxyPlace {
  id: string
  icon: GalaxyIcon
  color: string
  /** Position on the picture in percent. Chosen for tapping, not to scale. */
  x: number
  y: number
}

export const HOME_PLACE_ID = 'solar-system'
export const FACTS_PER_PLACE = 3

// Names, distances and facts are in the translations under galaxy.<id>
export const galaxyPlaces: GalaxyPlace[] = [
  { id: HOME_PLACE_ID, icon: 'sun', color: '#ffd23f', x: 50, y: 78 },
  { id: 'black-hole', icon: 'black-hole', color: '#ff9d3d', x: 50, y: 48 },
  { id: 'proxima', icon: 'star', color: '#ff7a59', x: 79, y: 74 },
  { id: 'trappist', icon: 'planets', color: '#ff9d6b', x: 21, y: 74 },
  { id: 'orion', icon: 'nebula', color: '#ff6fb5', x: 16, y: 42 },
  { id: 'pleiades', icon: 'cluster', color: '#7cc4ff', x: 32, y: 15 },
  { id: 'betelgeuse', icon: 'star', color: '#ff3b30', x: 68, y: 15 },
  { id: 'crab', icon: 'nebula', color: '#4fe0c0', x: 84, y: 42 },
]
