import { ref, readonly } from 'vue'
import { useAssetLoader } from './useAssetLoader'
import { getAllPlanetImageUrls } from '@/data/planets'
import type { Planet } from '@/types/planet'

const imageMap = ref<Map<string, HTMLImageElement>>(new Map())
const isReady = ref(false)
let loadPromise: Promise<void> | null = null

export function usePlanetImages() {
  const { loadImages, progress } = useAssetLoader()

  async function loadAll() {
    if (isReady.value) return
    if (loadPromise) return loadPromise

    loadPromise = (async () => {
      const urls = getAllPlanetImageUrls()
      const result = await loadImages(urls)
      imageMap.value = result
      isReady.value = true
    })()

    return loadPromise
  }

  function getImage(planet: Planet): HTMLImageElement | null {
    if (!planet.image) return null
    return imageMap.value.get(planet.image) ?? null
  }

  return {
    loadAll,
    getImage,
    isReady: readonly(isReady),
    progress,
  }
}
