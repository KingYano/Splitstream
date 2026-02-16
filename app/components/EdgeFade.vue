<template>
  <div
    class="absolute left-0 right-0 h-[90px] pointer-events-none z-10"
    :class="position === 'top' ? 'top-0 bg-gradient-to-b from-dark from-20% to-transparent' : 'bottom-0 bg-gradient-to-t from-dark from-80% to-transparent'"
  />
</template>

<script setup lang="ts">
defineProps<{
  position: 'top' | 'bottom'
}>()
</script>
