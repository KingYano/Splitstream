<template>
  <div
    class="absolute left-0 right-0 pointer-events-none z-10"
    :class="position === 'top' ? 'top-0' : 'bottom-0'"
    :style="{ height: position === 'top' ? '100px' : '80px' }"
  >
    <div
      class="absolute inset-0"
      :class="position === 'top'
        ? 'bg-gradient-to-b from-paper via-paper/60 to-transparent'
        : 'bg-gradient-to-t from-paper via-paper/70 to-transparent'"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  position: 'top' | 'bottom'
}>()
</script>
