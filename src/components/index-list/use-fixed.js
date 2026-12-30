import { ref } from 'vue'

export default function useFixed() {
  const groupRef = ref(null)
  const currentIndex = ref(0)
  function onScroll(y) {
    const groups = groupRef.value.children
    let index = 0
    while (index + 1 < groups.length && groups[index + 1].offsetTop <= y + 1) index++
    currentIndex.value = index
  }
  return { groupRef, onScroll, currentIndex }
}
