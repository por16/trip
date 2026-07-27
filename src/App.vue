<script setup lang="ts">
import { ref, provide } from 'vue'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import PhotoModal from './components/PhotoModal.vue'
import PlaceModal from './components/PlaceModal.vue'

const isPhotoOpened = ref(false)
const currentPhoto = ref('')

const openPhoto = (photo: string) => {
  currentPhoto.value = photo
  isPhotoOpened.value = true
}

const closePhoto = () => {
  isPhotoOpened.value = false
  currentPhoto.value = ''
}

provide('openPhoto', openPhoto)

interface Place {
  id: number
  name: string
  coordinates: [number, number]
  description: string
  picture: string
}

const isModalOpen = ref(false)
const selectedPlace = ref<Place | null>(null)

const openModal = (place: Place) => {
  selectedPlace.value = place
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedPlace.value = null
}

provide('openModal', openModal)
</script>

<template>
  <body>
    <Header />
    <div class="rest-page">
      <Sidebar class="rest-page--sidebar" />
      <section class="content">
        <router-view />
      </section>
    </div>
    <PhotoModal v-if="isPhotoOpened" :picture="currentPhoto" @close="closePhoto" />
    <PlaceModal v-if="isModalOpen && selectedPlace" :place="selectedPlace" @close="closeModal" />
  </body>
</template>

<style lang="scss">
body {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  background-color: var(--color-6);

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
}

.rest-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  width: 100%;
  margin-top: 60px;

  &--sidebar {
    margin-bottom: 10px;
  }

  @media (min-width: 480px) {
    margin-top: 80px;

    &--sidebar {
      margin-bottom: 20px;
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;

    &--sidebar {
      margin-left: 20px;
      height: 100%;
      align-self: flex-start;
      position: fixed;
    }
  }

  @media (min-width: 1920px) {
    width: 100%;
  }
}

.content {
  flex: 1;
  width: 100%;
  margin: 80px 10px 20px 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateX(-4px);

  @media (min-width: 1024px) {
    margin: 40px 30px 20px 100px;
  }

  @media (min-width: 1440px) {
    margin: 40px 30px 20px 120px;
  }

  @media (min-width: 1920px) {
    margin: 40px 100px 20px 200px;
  }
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
