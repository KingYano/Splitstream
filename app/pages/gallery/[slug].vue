<template>
  <div v-if="image" class="bg-dark min-h-screen text-white font-melody">
    <button
      class="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors"
      @click="router.back()"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      Back
    </button>

    <div class="w-full h-[50vh] overflow-hidden">
      <img
        :src="heroUrl(image.url)"
        :alt="image.label"
        class="w-full h-full object-cover"
      />
    </div>

    <div class="px-8 py-10">
      <h1 class="text-4xl font-bold tracking-wide">{{ image.label }}</h1>
    </div>

    <div class="px-8 pb-16 grid grid-cols-2 gap-4">
      <div
        v-for="rel in related"
        :key="rel.slug"
        class="overflow-hidden rounded-2xl aspect-[4/3]"
      >
        <img
          :src="rel.url"
          :alt="rel.label"
          class="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { findImageBySlug, getRelatedImages } from '~/data/gallery-images'

const route = useRoute()
const router = useRouter()

const slug = route.params.slug as string
const image = findImageBySlug(slug)

if (!image) {
  throw createError({ statusCode: 404, statusMessage: 'Image not found' })
}

const related = getRelatedImages(slug, 4)

useHead({ title: image.label })

function heroUrl(url: string): string {
  return url.replace(/w=\d+&h=\d+/, 'w=1400&h=900')
}
</script>
