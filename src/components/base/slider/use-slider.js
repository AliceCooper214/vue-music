import { ref, watch, onActivated, onDeactivated } from 'vue'
import useEmblaCarousel from 'embla-carousel-vue'
import Autoplay from 'embla-carousel-autoplay'

export default function useSlider() {
  const [rootRef, api] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ])
  const currentPageIndex = ref(0)
  watch(api, carousel => {
    if (!carousel) return
    const update = () => (currentPageIndex.value = carousel.selectedScrollSnap())
    carousel.on('select', update).on('reInit', update)
    update()
  })
  onActivated(() => api.value?.plugins().autoplay?.play())
  onDeactivated(() => api.value?.plugins().autoplay?.stop())
  return { rootRef, currentPageIndex }
}
