<template>
  <div class="bg-paper min-h-screen text-ink transition-colors duration-300">
    <SiteLoader @done="loaderDone = true" />
    <Transition name="nav-fade">
      <FloatingNav v-show="loaderDone" />
    </Transition>
    <div class="page-content" :class="loaderDone ? 'page-content-visible' : 'page-content-hidden'">
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
const loaderDone = ref(false)
provide('loaderDone', readonly(toRef(() => loaderDone.value)))
</script>

<style>
.page-content-hidden {
  opacity: 0;
}
.page-content-visible {
  opacity: 1;
  transition: opacity 0.5s ease;
}

.nav-fade-enter-active {
  transition: opacity 0.5s ease;
}
.nav-fade-enter-from {
  opacity: 0;
}
</style>
