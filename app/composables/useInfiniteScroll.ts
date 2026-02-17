import type { GalleryImage } from '~/data/gallery-images'
import { ITEM_SIZE } from '~/data/gallery-images'

export interface VisibleItem {
  key: string
  yPos: number
  image: GalleryImage
}

export function useInfiniteScroll(containerRef: Ref<HTMLElement | undefined>) {
  const scrollOffset = ref(0)
  const isDragging = ref(false)
  const lastTouchY = ref(0)
  const velocity = ref(0)
  const rafId = ref<number | null>(null)

  function onWheel(e: WheelEvent) {
    e.preventDefault()
    scrollOffset.value += e.deltaY * 0.8
  }

  function onTouchStart(e: TouchEvent) {
    const touch = e.touches[0]
    if (!touch) return
    isDragging.value = true
    lastTouchY.value = touch.clientY
    velocity.value = 0
    if (rafId.value !== null) cancelAnimationFrame(rafId.value)
  }

  function onTouchMove(e: TouchEvent) {
    if (!isDragging.value) return
    const touch = e.touches[0]
    if (!touch) return
    e.preventDefault()
    const touchY = touch.clientY
    const delta = lastTouchY.value - touchY
    velocity.value = delta
    lastTouchY.value = touchY
    scrollOffset.value += delta * 1.5
  }

  function onTouchEnd() {
    isDragging.value = false
    const decelerate = () => {
      if (Math.abs(velocity.value) < 0.5) return
      velocity.value *= 0.95
      scrollOffset.value += velocity.value
      rafId.value = requestAnimationFrame(decelerate)
    }
    decelerate()
  }

  function getVisibleItems(direction: 'up' | 'down', images: GalleryImage[]): VisibleItem[] {
    const totalHeight = ITEM_SIZE * images.length
    const offset = direction === 'up' ? scrollOffset.value : -scrollOffset.value
    const normalizedOffset = ((offset % totalHeight) + totalHeight * 100) % totalHeight

    const items: VisibleItem[] = []
    const visibleCount = 8
    const startIndex = Math.floor(normalizedOffset / ITEM_SIZE) - 2

    for (let i = startIndex; i < startIndex + visibleCount; i++) {
      const imgIndex = ((i % images.length) + images.length * 1000) % images.length
      const image = images[imgIndex]
      if (!image) continue
      const yPos = i * ITEM_SIZE - normalizedOffset

      items.push({
        key: `${direction}-${i}`,
        yPos,
        image,
      })
    }

    return items
  }

  watch(containerRef, (el, _, onCleanup) => {
    if (!el) return
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    onCleanup(() => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchmove', onTouchMove)
      if (rafId.value !== null) cancelAnimationFrame(rafId.value)
    })
  })

  onScopeDispose(() => {
    if (rafId.value !== null) cancelAnimationFrame(rafId.value)
  })

  return {
    scrollOffset,
    getVisibleItems,
    onTouchStart,
    onTouchEnd,
  }
}
