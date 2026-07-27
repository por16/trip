<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import Icons from './Icons.vue'

const router = useRouter()
const goHome = () => router.push('/')

const isVisible = ref(true)
let lastScrollY = 0

function handleScroll() {
  const currentScrollY = window.scrollY
  if (currentScrollY > lastScrollY && isVisible.value) {
    isVisible.value = false
  } else if (currentScrollY < lastScrollY && !isVisible.value) {
    isVisible.value = true
  }
  if (currentScrollY === 0) {
    isVisible.value = true
  }
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="header" :class="{ 'header--hidden': !isVisible }">
    <div class="icon-wrapper">
      <Icons name="sun" />
    </div>
    <p @click="goHome">Август 2026 - Калининград</p>
  </header>
</template>

<style lang="scss">
.header {
  width: 100vw;
  height: 50px;
  background-color: var(--color-1);
  border: var(--border);
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--text-color-4);
  cursor: pointer;
  box-shadow: var(--box-shadow);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  transition: transform 0.3s ease;

  p {
    margin-left: 8px;
    font-family: 'Cormorant Garamond', sans-serif;
    font-size: 16px;
    letter-spacing: 3px;
  }

  &--hidden {
    transform: translateY(-100%);
  }
}

.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);

  &:hover svg {
    transform: rotate(-8deg) scale(1.1);
  }
}

@media (min-width: 480px) {
  .header {
    height: 60px;
    & p {
      font-size: 18px;
    }
  }
}

@media (min-width: 576px) {
  .header {
    height: 60px;
    & p {
      font-size: 20px;
    }
  }
}

@media (min-width: 768px) {
  .header {
    height: 60px;
    & p {
      font-size: 24px;
    }
  }
}

@media (min-width: 1440px) {
  .header {
    &--hidden {
      transform: translateY(0);
    }
  }
}

@media (min-width: 1920px) {
  .header {
    height: 80px;
    & p {
      font-size: 40px;
    }
  }
}
</style>
