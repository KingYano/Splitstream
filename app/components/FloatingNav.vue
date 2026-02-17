<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-[var(--color-paper)]/90 backdrop-blur-sm border-b border-rule transition-colors duration-300">
    <div class="flex items-center justify-between h-14 px-6 md:px-10">
      <NuxtLink to="/" class="text-ink text-[15px] font-semibold tracking-tight hover:text-accent transition-colors duration-200">
        Splitstream
      </NuxtLink>

      <div class="flex items-center gap-6 md:gap-8">
        <NuxtLink
          to="/stories"
          class="flex items-baseline gap-1.5 text-muted hover:text-ink transition-colors duration-200"
        >
          <span class="text-[10px] font-medium tracking-wide">01</span>
          <span class="text-[12px] font-medium tracking-wide">Stories</span>
        </NuxtLink>
        <NuxtLink
          to="/about"
          class="flex items-baseline gap-1.5 text-muted hover:text-ink transition-colors duration-200"
        >
          <span class="text-[10px] font-medium tracking-wide">02</span>
          <span class="text-[12px] font-medium tracking-wide">About</span>
        </NuxtLink>

        <button
          class="w-8 h-8 flex items-center justify-center text-muted hover:text-ink transition-colors duration-200"
          :title="isDark ? 'Light mode' : 'Dark mode'"
          @click="toggle"
        >
          <svg v-if="isDark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useDarkMode } from '~/composables/useDarkMode'

const { isDark, toggle } = useDarkMode()
</script>
