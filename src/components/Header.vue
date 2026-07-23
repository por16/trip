<script setup lang="ts">
import Icons from './Icons.vue'

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

<template>
  <header class="header">
    <div class="icon-wrapper">
      <Icons name="sun" />
    </div>
    <p @click="emit('click')">Август 2026 - Калининград</p>
  </header>
</template>

<style lang="scss">
.header {
  background-color: var(--color-1);
  height: 60px;
  width: 100vw;
  border: var(--border);
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--text-color-4);
  font-size: 20px;
  cursor: pointer;
  box-shadow: var(--box-shadow);

  p {
    margin-left: 8px;
    font-family: 'Cormorant Garamond', sans-serif;
    font-size: 24px;
    letter-spacing: 3px;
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
</style>
