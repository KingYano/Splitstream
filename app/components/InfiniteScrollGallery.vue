<template>
  <div
    ref="containerRef"
    class="w-full h-screen bg-dark flex gap-3.5 p-4 cursor-grab select-none overflow-hidden relative font-melody"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
    <EdgeFade position="top" />

    <div
      class="flex-1 gallery-column-left"
      :class="loaderDone ? 'gallery-column-visible' : 'gallery-column-hidden'"
    >
      <ScrollColumn :items="leftItems" direction="up" />
    </div>
    <div
      class="flex-1 gallery-column-right"
      :class="loaderDone ? 'gallery-column-visible' : 'gallery-column-hidden'"
    >
      <ScrollColumn :items="rightItems" direction="down" />
    </div>

    <EdgeFade position="bottom" />
  </div>
</template>

<script setup lang="ts">
import { useInfiniteScroll } from '~/composables/useInfiniteScroll'
import { LEFT_IMAGES, RIGHT_IMAGES } from '~/data/gallery-images'

const loaderDone = inject<Ref<boolean>>('loaderDone', ref(true))

const containerRef = ref<HTMLElement>()
const { getVisibleItems, onTouchStart, onTouchEnd } = useInfiniteScroll(containerRef)

const leftItems = computed(() => getVisibleItems('up', LEFT_IMAGES))
const rightItems = computed(() => getVisibleItems('down', RIGHT_IMAGES))
</script>

<style scoped>
.gallery-column-hidden {
  opacity: 0;
  transform: scale(0.96);
}
.gallery-column-visible {
  opacity: 1;
  transform: scale(1);
}
.gallery-column-left {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.gallery-column-right {
  transition: opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s;
}
</style>
