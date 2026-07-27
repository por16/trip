<script lang="ts" setup>
import { ref, onMounted, inject } from 'vue'
import { load } from '@2gis/mapgl'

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

const openModal = inject<(place: Place) => void>('openModal')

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
        if (openModal) {
          openModal(place)
        }
      })
    })
  })
})
</script>

<template>
  <section ref="mapContainer" class="map-container"></section>
</template>

<style lang="scss">
.map-container {
  margin: 20px 10px;
  width: 300px;
  height: 600px;
  border: 2px solid var(--color-1);
  transform: translateX(4px);

  @media (min-width: 480px) {
    width: 400px;
    height: 800px;
  }

  @media (min-width: 768px) {
    width: 500px;
    height: 1000px;
  }

  @media (min-width: 1024px) {
    width: 700px;
    height: 1000px;
  }

  @media (min-width: 1440px) {
    width: 1000px;
    height: 500px;
  }

  @media (min-width: 1920px) {
    width: 1400px;
    height: 600px;
  }
}
</style>
