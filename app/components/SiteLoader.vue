<template>
  <Teleport to="body">
    <Transition :css="false" @leave="onLeave">
      <div
        v-if="visible"
        class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark w-screen h-screen"
      >
        <!-- Content Wrapper for separate animation -->
        <div class="loader-content flex flex-col items-center justify-center">
          <!-- Spinner + Content -->
          <div class="relative flex items-center justify-center w-48 h-48">
            <svg
              class="absolute inset-0 w-full h-full animate-spin-slow"
              viewBox="0 0 192 192"
              fill="none"
            >
              <circle
                cx="96"
                cy="96"
                r="92"
                stroke="rgba(255,255,255,0.1)"
                stroke-width="2"
              />
              <circle
                cx="96"
                cy="96"
                r="92"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-dasharray="145 433"
              />
            </svg>

            <!-- Text Inside Circle -->
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="font-melody text-white tracking-wide mb-1" style="font-size: 24px">
                Splitstream
              </span>

              <!-- Rotating words -->
              <div class="h-5 overflow-hidden relative w-full flex justify-center">
                <Transition name="word-swap" mode="out-in">
                  <span
                    :key="currentWord"
                    class="block text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase absolute top-0"
                  >
                    {{ currentWord }}
                  </span>
                </Transition>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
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

onMounted(() => {
  document.body.style.overflow = 'hidden'

  interval = setInterval(() => {
    if (wordIndex.value < words.length - 1) {
      wordIndex.value++
    }
  }, WORD_DURATION)

  setTimeout(() => {
    if (interval) clearInterval(interval)
    visible.value = false
  }, TOTAL_DURATION)
})

function onLeave(el: Element, done: () => void) {
  const content = el.querySelector('.loader-content')

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = ''
      emit('done')
      done()
    }
  })

  // 1. Fade out content and move it up slightly
  tl.to(content, {
    opacity: 0,
    y: -50,
    duration: 0.8,
    ease: 'power3.inOut'
  })

  // 2. Slide the curtain up to reveal the page
  tl.to(el, {
    yPercent: -100,
    duration: 1.2,
    ease: 'expo.inOut'
  }, '-=0.5')
}

onUnmounted(() => {
  if (interval) clearInterval(interval)
  document.body.style.overflow = ''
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

@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}
.animate-spin-slow {
  animation: spin-slow 1.8s linear infinite;
}
</style>
