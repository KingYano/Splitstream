<template>
  <Transition :css="false" @leave="onLeave">
    <div
      v-if="visible"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-paper w-screen h-screen overflow-hidden transition-colors duration-300"
    >
      <div class="loader-content flex flex-col items-center">
        <h1 class="text-ink text-4xl md:text-6xl font-light tracking-tight leading-none loader-brand opacity-0">
          Splitstream
        </h1>

        <div class="h-5 overflow-hidden relative w-full flex justify-center mt-3">
          <Transition name="word-swap" mode="out-in">
            <span
              :key="currentWord"
              class="block text-[10px] font-medium tracking-[0.4em] text-muted uppercase absolute top-0"
            >
              {{ currentWord }}
            </span>
          </Transition>
        </div>

        <div class="w-48 h-px bg-rule mt-6 relative overflow-hidden">
          <div class="loader-bar absolute inset-y-0 left-0 w-0 bg-accent h-full" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import gsap from 'gsap'

const emit = defineEmits<{ done: [] }>()

const words = ['authentic', 'adventure', 'exploration']
const WORD_DURATION = 1200
const TOTAL_DURATION = words.length * WORD_DURATION + 400

const visible = ref(true)
const wordIndex = ref(0)
const currentWord = computed(() => words[wordIndex.value])

let interval: ReturnType<typeof setInterval> | undefined
const timeoutId = ref<ReturnType<typeof setTimeout>>()

useHead({
  bodyAttrs: {
    style: computed(() => visible.value ? 'overflow: hidden' : ''),
  },
})

onMounted(() => {
  gsap.to('.loader-brand', {
    opacity: 1,
    duration: 0.7,
    ease: 'power2.out',
    delay: 0.2,
  })

  gsap.to('.loader-bar', {
    width: '100%',
    duration: TOTAL_DURATION / 1000 - 0.4,
    ease: 'power1.inOut',
    delay: 0.3,
  })

  interval = setInterval(() => {
    if (wordIndex.value < words.length - 1) {
      wordIndex.value++
    }
  }, WORD_DURATION)

  timeoutId.value = setTimeout(() => {
    if (interval) clearInterval(interval)
    visible.value = false
  }, TOTAL_DURATION)
})

function onLeave(el: Element, done: () => void) {
  const content = el.querySelector('.loader-content')

  const tl = gsap.timeline({
    onComplete: () => {
      emit('done')
      done()
    },
  })

  tl.to(content, {
    opacity: 0,
    y: -20,
    duration: 0.4,
    ease: 'power2.in',
  })

  tl.to(el, {
    opacity: 0,
    duration: 0.4,
    ease: 'power2.in',
  }, '-=0.1')
}

onUnmounted(() => {
  if (interval) clearInterval(interval)
  if (timeoutId.value) clearTimeout(timeoutId.value)
})
</script>

<style scoped>
.word-swap-enter-active,
.word-swap-leave-active {
  transition: all 0.35s ease;
}
.word-swap-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.word-swap-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
