<script setup lang="ts">
useHead({ title: 'About' })
</script>

<template>
  <div class="min-h-screen pt-14 pb-24">
    <div class="text-center px-6 pt-16 pb-16">
      <span class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase block mb-3">02</span>
      <h1 class="text-4xl md:text-6xl font-light tracking-tight text-ink">About</h1>
      <div class="w-8 h-[2px] bg-accent mx-auto mt-4" />
    </div>

    <div class="max-w-4xl mx-auto px-6 md:px-10">
      <blockquote class="text-center py-12 md:py-16">
        <p class="text-xl md:text-2xl font-light text-ink leading-relaxed max-w-3xl mx-auto">
          "Splitstream is a visual experience built around the raw beauty of nature and exploration.
          Each image is an invitation to pause, observe, and feel the quiet power of untouched landscapes."
        </p>
      </blockquote>

      <div class="h-px bg-rule" />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 py-12 md:py-16">
        <div>
          <h2 class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase mb-4">The Collection</h2>
          <p class="text-sm text-muted leading-relaxed">
            Splitstream gathers ten carefully selected photographs spanning alpine summits, coastal horizons,
            ancient forests, and desert expanses. The gallery is designed as a continuous scroll &mdash; a stream
            of visual fragments that mirror the pace of a journey. No interruptions, no categories, just a flow
            of light and terrain.
          </p>
        </div>

        <div>
          <h2 class="text-[10px] font-medium tracking-[0.3em] text-muted uppercase mb-4">Themes</h2>
          <ul class="space-y-2">
            <li class="text-sm text-ink flex items-center gap-3">
              <span class="w-1 h-1 rounded-full bg-accent shrink-0" />
              Nature
            </li>
            <li class="text-sm text-ink flex items-center gap-3">
              <span class="w-1 h-1 rounded-full bg-accent shrink-0" />
              Exploration
            </li>
            <li class="text-sm text-ink flex items-center gap-3">
              <span class="w-1 h-1 rounded-full bg-accent shrink-0" />
              Landscapes
            </li>
            <li class="text-sm text-ink flex items-center gap-3">
              <span class="w-1 h-1 rounded-full bg-accent shrink-0" />
              Light & Atmosphere
            </li>
          </ul>
        </div>
      </div>

      <div class="h-px bg-rule" />

      <div class="text-center pt-12">
        <span class="text-[11px] text-muted tracking-wide">
          Designed & built by
          <a
            href="https://yanisbelkadi.fr"
            target="_blank"
            rel="noopener noreferrer"
            class="text-ink hover:text-accent transition-colors duration-200"
          >
            Yanis Belkadi
          </a>
        </span>
      </div>
    </div>
  </div>
</template>
