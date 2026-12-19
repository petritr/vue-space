export interface PlanetFact {
  title: string
  description: string
  icon: string
}

export interface Planet {
  id: string
  name: string
  color: string
  image?: string
  /** Picture width compared to the planet itself. Larger than 1 when it has rings. */
  imageScale?: number
  size: number
  orbitRadius: number
  orbitSpeed: number
  description: string
  funComparison: string
  facts: PlanetFact[]
  availableGames: string[]
}
