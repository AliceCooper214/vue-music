import { watch } from 'vue'
import { usePlayerStore } from '@/store/player'
import useEmblaCarousel from 'embla-carousel-vue'

export default function useMiniSlider() {
  const store = usePlayerStore()
  const [sliderWrapperRef, api] = useEmblaCarousel({ loop: true })

  function syncIndex() {
    if (!store.fullScreen && store.playlist[store.currentIndex]) {
      api.value?.scrollTo(store.currentIndex, true)
    }
  }

  watch(api, carousel => {
    if (!carousel) return
    carousel.on('reInit', syncIndex).on('select', () => {
      const index = carousel.selectedScrollSnap()
      if (!store.fullScreen && store.playlist[index] && index !== store.currentIndex) {
        store.currentIndex = index
      }
    })
    syncIndex()
  })
  watch(() => store.currentIndex, syncIndex, { flush: 'post' })
  watch(
    [() => store.fullScreen, () => store.playlist.length],
    () => {
      if (!store.fullScreen) api.value?.reInit()
    },
    { flush: 'post' }
  )
  return { sliderWrapperRef }
}
