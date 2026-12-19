import { ref, readonly } from 'vue'

const imageCache = new Map<string, HTMLImageElement>()

export function useAssetLoader() {
  const progress = ref(0)
  const isLoading = ref(false)

  async function loadImage(src: string): Promise<HTMLImageElement> {
    const cached = imageCache.get(src)
    if (cached) return cached

    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        imageCache.set(src, img)
        resolve(img)
      }
      img.onerror = reject
      img.src = src
    })
  }

  async function loadImages(srcs: string[]): Promise<Map<string, HTMLImageElement>> {
    isLoading.value = true
    progress.value = 0
    const result = new Map<string, HTMLImageElement>()
    let loaded = 0

    const promises = srcs.map(async (src) => {
      try {
        const img = await loadImage(src)
        result.set(src, img)
      } catch {
        console.warn(`Failed to load image: ${src}`)
      }
      loaded++
      progress.value = loaded / srcs.length
    })

    await Promise.all(promises)
    isLoading.value = false
    return result
  }

  return {
    loadImage,
    loadImages,
    progress: readonly(progress),
    isLoading: readonly(isLoading),
  }
}
