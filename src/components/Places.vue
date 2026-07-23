<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { load } from '@2gis/mapgl'
import PlaceModal from './PlaceModal.vue'

const mapContainer = ref<HTMLElement | null>(null)

interface Place {
  id: number
  name: string
  coordinates: [number, number]
  description: string
  picture: string
}

const places = ref<Place[]>([])
const error = ref<string | null>(null)

const fetchPlaces = async () => {
  try {
    const response = await fetch('./places.json')
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }
    places.value = await response.json()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
  }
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

onMounted(async () => {
  await fetchPlaces()
  load().then((mapgl) => {
    if (!mapContainer.value) return

    const map = new mapgl.Map(mapContainer.value, {
      center: [20.516, 54.709152],
      zoom: 12,
      key: 'f7b1c47d-a099-4f85-94fb-0f8dcaf1b477',
    })

    places.value.forEach((place) => {
      const marker = new mapgl.Marker(map, {
        coordinates: place.coordinates,
      })
      marker.on('click', () => {
        openModal(place)
      })
    })
  })
})
</script>

<template>
  <section ref="mapContainer" class="map-container"></section>
  <PlaceModal v-if="isModalOpen && selectedPlace" :place="selectedPlace" @close="closeModal" />
</template>

<style lang="scss">
.map-container {
  width: 70vw;
  height: 100%;
  border: 2px solid var(--color-1);
}
</style>
