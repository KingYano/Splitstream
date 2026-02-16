<template>
  <div class="h-full relative overflow-hidden rounded-[20px]">
    <div
      v-for="(item, index) in items"
      :key="item.key"
      class="absolute top-0 left-0 right-0 rounded-2xl overflow-hidden will-change-transform cursor-pointer"
      :class="loaderDone ? 'image-visible' : 'image-hidden'"
      :style="{
        height: `${IMAGE_HEIGHT}px`,
        transform: `translateY(${item.yPos}px)`,
        transitionDelay: loaderDone ? `${index * 80}ms` : '0ms',
      }"
      @pointerdown="onPointerDown"
      @pointerup="(e) => onPointerUp(e, item.image.slug)"
      @mouseenter="onMouseEnter(item.image.slug)"
      @mousemove="(e) => onMouseMove(e, item.image.slug)"
      @mouseleave="onMouseLeave"
    >
      <img
        :src="item.image.url"
        :alt="item.image.label"
        loading="eager"
        draggable="false"
        class="w-full h-full object-cover block select-none pointer-events-none"
      />
      <div
        class="absolute pointer-events-none px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-semibold tracking-[1.5px] uppercase whitespace-nowrap transition-opacity duration-200"
        :class="hoveredSlug === item.image.slug ? 'opacity-100' : 'opacity-0'"
        :style="{
          left: `${mousePos.x + 14}px`,
          top: `${mousePos.y + 14}px`,
        }"
      >
        {{ item.image.label }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { VisibleItem } from '~/composables/useInfiniteScroll'
import { IMAGE_HEIGHT } from '~/data/gallery-images'

defineProps<{
  items: VisibleItem[]
  direction: 'up' | 'down'
}>()

const loaderDone = inject<Ref<boolean>>('loaderDone', ref(true))
const router = useRouter()
const pointerStart = ref({ x: 0, y: 0 })

const hoveredSlug = ref<string | null>(null)
const mousePos = ref({ x: 0, y: 0 })

function onPointerDown(e: PointerEvent) {
  pointerStart.value = { x: e.clientX, y: e.clientY }
}

function onPointerUp(e: PointerEvent, slug: string) {
  const dx = e.clientX - pointerStart.value.x
  const dy = e.clientY - pointerStart.value.y
  if (Math.sqrt(dx * dx + dy * dy) < 5) {
    router.push(`/gallery/${slug}`)
  }
}

function onMouseEnter(slug: string) {
  hoveredSlug.value = slug
}

function onMouseMove(e: MouseEvent, slug: string) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  mousePos.value = { x: e.clientX - rect.left, y: e.clientY - rect.top }
  hoveredSlug.value = slug
}

function onMouseLeave() {
  hoveredSlug.value = null
}
</script>

<style scoped>
.image-hidden {
  opacity: 0 !important;
}
.image-visible {
  transition: opacity 0.5s ease;
}
</style>
