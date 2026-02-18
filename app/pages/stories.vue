<script setup lang="ts">
import { STORIES, getStoryImage, formatStoryDate } from '~/data/stories'

useHead({ title: 'Stories' })
</script>

<template>
  <div class="min-h-screen pt-14 pb-24">
    <div class="text-center px-6 pt-16 pb-20">
      <span class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase block mb-3">01</span>
      <h1 class="text-4xl md:text-6xl font-light tracking-tight text-ink">Récits d'exploration</h1>
      <p class="text-sm text-muted mt-4 max-w-md mx-auto leading-relaxed">
        Field notes and reflections from journeys through untouched landscapes.
      </p>
      <div class="w-8 h-[2px] bg-accent mx-auto mt-6" />
    </div>

    <div class="max-w-6xl mx-auto px-6 md:px-10 space-y-20 md:space-y-28">
      <article
        v-for="(story, index) in STORIES"
        :key="story.id"
        class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
      >
        <NuxtLink
          :to="`/gallery/${story.imageSlug}`"
          class="group overflow-hidden md:row-start-1"
          :class="index % 2 === 0 ? 'md:col-start-1 md:col-span-7' : 'md:col-start-6 md:col-span-7'"
        >
          <div class="aspect-[4/3] overflow-hidden">
            <img
              v-if="getStoryImage(story)"
              :src="getStoryImage(story)!.url"
              :alt="story.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </NuxtLink>

        <div
          class="md:row-start-1"
          :class="[
            index % 2 === 0 ? 'md:col-start-8 md:col-span-5' : 'md:col-start-1 md:col-span-5',
            index % 2 !== 0 ? 'md:mt-16' : '',
          ]"
        >
          <span class="text-[10px] font-medium tracking-[0.2em] text-muted uppercase block mb-3">
            {{ formatStoryDate(story.date) }}
          </span>
          <h2 class="text-2xl md:text-3xl font-light tracking-tight text-ink leading-tight mb-4">
            {{ story.title }}
          </h2>
          <p class="text-sm text-muted leading-relaxed mb-5">
            {{ story.excerpt }}
          </p>
          <NuxtLink
            :to="`/gallery/${story.imageSlug}`"
            class="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-ink hover:text-accent transition-colors duration-200"
          >
            View image
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>
