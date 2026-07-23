<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import { useCurrentPage } from '@/stores/currentPage.ts'

const Greeting = defineAsyncComponent(() => import('./Greeting.vue'))
const Calendar = defineAsyncComponent(() => import('./Calendar.vue'))
const Activities = defineAsyncComponent(() => import('./Activities.vue'))
const Food = defineAsyncComponent(() => import('./Food.vue'))
const Places = defineAsyncComponent(() => import('./Places.vue'))

const { currentPage, setPage } = useCurrentPage('greeting')
</script>

<template>
  <body>
    <Header @click="setPage('greeting')" />
    <div class="rest-page">
      <Sidebar
        :active-section="currentPage"
        @click="(section) => setPage(section)"
        class="rest-page--sidebar"
      />
      <section
        :class="{
          'content--homepage': currentPage === 'greeting',
          content: currentPage !== 'greeting',
        }"
      >
        <Greeting v-if="currentPage === 'greeting'" />
        <Calendar v-if="currentPage === 'calendar'" />
        <Activities v-if="currentPage === 'activities'" />
        <Food v-if="currentPage === 'food'" />
        <Places v-if="currentPage === 'places'" />
      </section>
    </div>
  </body>
</template>

<style lang="scss">
body {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: var(--color-6);
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(193, 154, 107, 0.1);
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-1);
  }
}

body > header {
  flex-shrink: 0;
  position: fixed;
  z-index: 10;
}

.rest-page {
  display: flex;
  margin-left: 40px;
  align-items: flex-start;
  flex: 1;

  &--sidebar {
    position: fixed;
    left: 40px;
    top: 35vh;
  }
}

.content {
  margin: 100px auto 40px auto;
  width: 85vw;
  max-width: 1600px;
  height: 80vh;
  max-height: 800px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.content--homepage {
  margin: 80px 80px 40px 100px;
  flex: 1;
  display: flex;
  justify-content: center;
}

.tooltip {
  display: none;
  font-size: 14px;
  background-color: var(--text-color-3);
  border: var(--border);
  box-shadow: var(--box-shadow);
  color: var(--color-3);
  padding: 5px 10px;
  border-radius: 5px;
  z-index: 1000;
}
</style>
