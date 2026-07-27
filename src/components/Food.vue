<script lang="ts" setup>
import { ref, onMounted, inject } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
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

const openPhoto = inject<(photo: string) => void>('openPhoto')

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
      :modules="[Navigation, Pagination]"
      :space-between="10"
      :centered-slides="true"
      :speed="800"
      :rewind="true"
      :initial-slide="2"
      navigation
      pagination
      :breakpoints="{
        320: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        480: {
          slidesPerView: 1.2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 1.7,
          spaceBetween: 10,
        },
        1024: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        1440: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        1920: {
          slidesPerView: 3.5,
          spaceBetween: 30,
        },
        2400: {
          slidesPerView: 5,
          spaceBetween: 30,
        },
      }"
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
              @click="openPhoto?.(slide.picture)"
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
  width: 100%;
  padding: 20px 16px;

  @media (min-width: 480px) {
    padding: 30px 24px;
  }

  @media (min-width: 480px) {
    padding: 40px;
  }

  @media (min-width: 1024px) {
    padding: 0px 80px 60px 80px;
  }
}

.food__header {
  font-family: 'Cormorant Garamond';
  font-size: clamp(28px, 5vw, 40px);
  color: var(--text-color-2);
  font-style: italic;
  margin-bottom: 12px;
  margin-left: 10vw;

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
    margin-left: 10vw;
  }

  @media (min-width: 768px) {
    &--underline {
      margin-bottom: 40px;
    }
  }
}

.swiper {
  width: 100%;
  max-width: 600px;
  margin: 20px auto;
  overflow: hidden;
  font-family: 'Inter';
  padding-bottom: 40px;

  @media (min-width: 480px) {
    max-width: 500px;
    box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
    border-radius: 20px;
  }

  @media (min-width: 768px) {
    max-width: 700px;
  }

  @media (min-width: 1024px) {
    max-width: 780px;
  }

  @media (min-width: 1440px) {
    max-width: 1120px;
  }

  @media (min-width: 1920px) {
    max-width: 1500px;
  }

  @media (min-width: 2400px) {
    max-width: 2000px;
  }
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
}

.slide-content {
  width: 100%;
  max-width: 360px;
  background-color: var(--color-4);
  border-radius: 20px;
  color: var(--text-color-2);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  @media (min-width: 480px) {
    height: 580px;
  }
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
  width: 36px;
  height: 36px;
  background-color: var(--color-3);
  border: 1px solid var(--color-1);
  border-radius: 50%;
  padding: 10px;
  transition: 0.3s;
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);

  &:hover {
    color: var(--text-color-2);
    border-color: var(--text-color-2);
  }

  @media (min-width: 480px) {
    width: 40px;
    height: 40px;
  }

  @media (min-width: 1440px) {
    width: 50px;
    height: 50px;
    padding: 16px;
  }
}

.swiper-button-next {
  transform: translate(2px, -90px);

  @media (min-width: 480px) {
    transform: translate(2px, -60px);
  }

  @media (min-width: 768px) {
    transform: translate(-116px, 0px);
  }

  @media (min-width: 1024px) {
    transform: translate(-164px, 0px);
  }

  @media (min-width: 1440px) {
    transform: translate(-350px, 0px);
  }

  @media (min-width: 1920px) {
    transform: translate(-500px, 0px);
  }

  @media (min-width: 2400px) {
    transform: translate(-760px, 0px);
  }
}

.swiper-button-prev {
  transform: translate(-2px, -90px);

  @media (min-width: 480px) {
    transform: translate(-2px, -60px);
  }

  @media (min-width: 768px) {
    transform: translate(114px, 0px);
  }

  @media (min-width: 1024px) {
    transform: translate(340px, 0px);
  }

  @media (min-width: 1920px) {
    transform: translate(500px, 0px);
  }

  @media (min-width: 2400px) {
    transform: translate(760px, 0px);
  }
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
  top: 12px;
  left: 12px;
  background-color: rgb(175, 147, 113);
  padding: 6px 14px;
  color: var(--color-3);
  border-radius: 30px;
  font-size: clamp(12px, 2vw, 14px);
  z-index: 2;
  text-transform: uppercase;
  letter-spacing: 1px;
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
    font-size: clamp(22px, 4vw, 28px);
    margin: 20px 0;
  }

  &--description {
    font-size: clamp(14px, 2vw, 16px);
    line-height: 1.6;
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
