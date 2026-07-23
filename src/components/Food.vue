<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules'
import Icons from './Icons.vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

interface Slide {
  title: string
  picture: string
  type: string
  link: string
  placement: string
  description: string
}

const slides = ref<Slide[]>([])
const error = ref<string | null>(null)

const fetchFood = async () => {
  try {
    const response = await fetch('./food.json')
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }
    slides.value = await response.json()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
  }
}

onMounted(() => {
  fetchFood()
})
</script>

<template>
  <section class="food">
    <header class="food__header">
      <span>Где </span>
      <span>поесть</span>
    </header>
    <div class="food__header--underline"></div>
    <Swiper
      :modules="[Navigation, Pagination, EffectCoverflow]"
      :slides-per-view="3"
      :space-between="0"
      :centered-slides="true"
      :speed="800"
      :rewind="true"
      :initial-slide="2"
      navigation
      pagination
    >
      <SwiperSlide v-for="(slide, idx) in slides" :key="idx">
        <div class="slide-content">
          <div class="slide-content__main">
            <div class="slide-content__type-pill">
              {{ slide.type }}
            </div>
            <img
              :src="slide.picture"
              class="slide-content__image"
              alt="Фото ресторана или кухни"
              width="200"
              height="200"
            />
            <div class="slide-content__description">
              <p class="slide-content__description--title">{{ slide.title }}</p>
              <p class="slide-content__description--description">{{ slide.description }}</p>
            </div>
          </div>
          <div class="slide-content__footer">
            <div class="slide-content__footer--placement">
              <div class="slide-content__footer--icon"><Icons name="placemark" /></div>
              <p>{{ slide.placement }}</p>
            </div>
            <a :href="slide.link">Ссылка на сайт</a>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style lang="scss">
.food {
  height: 100%;
  width: 100%;
  padding-bottom: 80px;
}

.food__header {
  font-family: 'Cormorant Garamond';
  font-size: 40px;
  color: var(--text-color-2);
  font-style: italic;
  margin-bottom: 20px;
  margin-left: 20px;

  & span {
    &:first-child {
      color: var(--text-color-1);
      font-style: normal;
    }
  }

  &--underline {
    width: 48px;
    height: 2px;
    background: linear-gradient(90deg, #c5a882, transparent);
    border-radius: 1px;
    margin-left: 20px;
  }
}

.swiper {
  height: auto;
  min-height: 560px;
  width: 100%;
  max-width: 80vw;
  overflow: visible;
  font-family: 'Inter';
  margin: 40px 0;
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
}

.slide-content {
  width: 100%;
  max-width: 380px;
  height: 500px;
  background-color: var(--color-4);
  border-radius: 20px;
  color: var(--text-color-2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.swiper-pagination-bullet {
  border: 2px solid var(--color-1);
  background-color: transparent;
  margin-top: 20px;
}

.swiper-pagination-bullet-active {
  background-color: var(--color-1);
  width: 20px;
  border-radius: 20px;
}

.swiper-button-next,
.swiper-button-prev {
  color: var(--color-1);
  width: 50px;
  height: 50px;
  background-color: var(--color-3);
  border: 1px solid var(--color-1);
  border-radius: 50%;
  padding: 16px;
  transition: 0.3s;
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);

  &:hover {
    color: var(--text-color-2);
    border-color: var(--text-color-2);
  }
}

.swiper-button-next {
  transform: translateX(30px);
}

.swiper-button-prev {
  transform: translateX(-30px);
}

.swiper-button-disabled {
  opacity: 0.8;
}

.slide-content__main {
  display: flex;
  flex-direction: column;
  position: relative;
  border-radius: 20px;
  flex: 1;
}

.slide-content__type-pill {
  position: absolute;
  top: 10px;
  left: 10px;
  background-color: rgb(175, 147, 113);
  padding: 8px;
  color: var(--color-3);
  border-radius: 12px;
  font-size: 14px;
  z-index: 2;
}

.slide-content__image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
}

.slide-content__description {
  display: flex;
  flex-direction: column;
  padding: 10px 20px;
  color: var(--text-color-1);

  &--title {
    font-weight: 500;
    font-family: 'Cormorant Garamond';
    font-size: 26px;
    margin: 20px 0;
  }

  &--description {
    font-size: 14px;
  }
}

.slide-content__footer {
  display: flex;
  flex-direction: column;
  padding: 0 20px 20px 20px;
  width: 100%;
  flex-shrink: 0;

  &--placement {
    padding: 0 20px;
    border: 1px solid var(--color-7);
    color: var(--color-7);
    background-color: var(--color-5);
    padding: 10px 14px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    font-size: 12px;
    margin: 20px 0 10px 0;
  }

  &--icon {
    width: 20px;
    height: 20px;
    display: flex;
  }

  & p {
    margin-left: 10px;
    color: var(--text-color-1);
  }

  & a {
    color: var(--color-3);
    background-color: var(--color-1);
    padding: 10px 14px;
    border-radius: 10px;
    transition: 0.3s;
    text-align: center;

    &:hover {
      transform: scale(1.05);
    }
  }
}
</style>
