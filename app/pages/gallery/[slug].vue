<template>
  <div v-if="image" class="bg-paper min-h-screen text-ink pt-14 transition-colors duration-300">
    <div class="flex items-center justify-between px-6 md:px-10 h-12 border-b border-rule">
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-muted hover:text-ink transition-colors duration-200"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span class="text-[11px] font-medium tracking-wide">Back</span>
      </NuxtLink>
      <span class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase">
        IMG {{ String(image.id).padStart(2, '0') }}
      </span>
    </div>

    <div class="w-full aspect-[16/9] max-h-[60vh] overflow-hidden">
      <img
        :src="heroUrl(image.url)"
        :alt="image.label"
        class="w-full h-full object-cover"
      />
    </div>

    <div class="px-6 md:px-10 py-8">
      <div class="flex items-baseline gap-3 mb-1">
        <span class="text-[10px] font-medium tracking-[0.2em] text-accent">{{ String(image.id).padStart(2, '0') }}</span>
      </div>
      <h1 class="text-3xl md:text-5xl font-light tracking-tight text-ink leading-tight">
        {{ image.label }}
      </h1>

      <div class="w-10 h-[2px] bg-accent mt-5 mb-6" />

      <div class="flex gap-12 mb-12">
        <div>
          <span class="text-[10px] font-medium tracking-[0.2em] text-muted uppercase block mb-1">Type</span>
          <span class="text-[13px] text-ink">Landscape</span>
        </div>
        <div>
          <span class="text-[10px] font-medium tracking-[0.2em] text-muted uppercase block mb-1">Collection</span>
          <span class="text-[13px] text-ink">Splitstream</span>
        </div>
      </div>
    </div>

    <div class="px-6 md:px-10 pb-16">
      <div class="flex items-center gap-4 mb-6">
        <span class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase">
          Related
        </span>
        <div class="flex-1 h-px bg-rule" />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-[3px]">
        <NuxtLink
          v-for="rel in related"
          :key="rel.slug"
          :to="`/gallery/${rel.slug}`"
          class="group overflow-hidden aspect-[4/3] relative"
        >
          <img
            :src="rel.url"
            :alt="rel.label"
            class="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
          />
          <div class="absolute inset-0 bg-paper/0 group-hover:bg-paper/50 transition-colors duration-300 flex items-end p-3">
            <span class="text-ink text-[12px] font-medium tracking-tight opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {{ rel.label }}
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { findImageBySlug, getRelatedImages } from '~/data/gallery-images'

const route = useRoute()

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
