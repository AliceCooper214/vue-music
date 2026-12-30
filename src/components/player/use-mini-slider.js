import { watch } from 'vue'
import { useStore } from 'vuex'
import useEmblaCarousel from 'embla-carousel-vue'

export default function useMiniSlider() {
  const { state, commit } = useStore()
  const [sliderWrapperRef, api] = useEmblaCarousel({ loop: true })

  function syncIndex() {
    if (!state.fullScreen && state.playlist[state.currentIndex]) {
      api.value?.scrollTo(state.currentIndex, true)
    }
  }

  watch(api, carousel => {
    if (!carousel) return
    carousel.on('reInit', syncIndex).on('select', () => {
      const index = carousel.selectedScrollSnap()
      if (!state.fullScreen && state.playlist[index] && index !== state.currentIndex) {
        commit('setCurrentIndex', index)
      }
    })
    syncIndex()
  })
  watch(() => state.currentIndex, syncIndex, { flush: 'post' })
  watch(
    [() => state.fullScreen, () => state.playlist.length],
    () => {
      if (!state.fullScreen) api.value?.reInit()
    },
    { flush: 'post' }
  )
  return { sliderWrapperRef }
}
