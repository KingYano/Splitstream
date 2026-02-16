<template>
  <div class="bg-dark min-h-screen">
    <SiteLoader @done="loaderDone = true" />
    <Transition name="nav-fade">
      <FloatingNav v-show="loaderDone" />
    </Transition>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const loaderDone = ref(false)
provide('loaderDone', readonly(toRef(() => loaderDone.value)))
</script>

<style>
.nav-fade-enter-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.nav-fade-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
