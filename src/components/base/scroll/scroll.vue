<template>
  <div ref="root" class="native-scroll" style="overflow: hidden auto"><slot /></div>
</template>

<script setup>
import { ref, watch, onActivated } from 'vue'
import { useScroll } from '@vueuse/core'
const emit = defineEmits(['scroll'])
const root = ref(null)
const { y } = useScroll(root)
watch(y, value => emit('scroll', value))
onActivated(() => {
  if (root.value) root.value.scrollTop = y.value
})

function scrollToElement(target, smooth = true) {
  const el = root.value
  if (!el || !target) return
  const top = el.scrollTop + target.getBoundingClientRect().top - el.getBoundingClientRect().top
  el.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' })
}
defineExpose({
  scrollToElement,
  scrollToTop: () => root.value?.scrollTo({ top: 0, behavior: 'smooth' }),
})
</script>

<style scoped>
.native-scroll {
  overscroll-behavior-y: contain;
  scrollbar-width: none;
}
.native-scroll::-webkit-scrollbar {
  display: none;
}
</style>
