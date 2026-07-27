<script lang="ts" setup>
import { ref, onMounted, inject } from 'vue'
import Icons from './Icons.vue'

interface Activity {
  title: string
  picture: string
  where: string
  duration: string
  location: string
  description: string
}

const activitiesList = ref<Activity[]>([])
const error = ref<string | null>(null)

const fetchActivities = async () => {
  try {
    const response = await fetch('./activities.json')
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }
    activitiesList.value = await response.json()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
  }
}

const openPhoto = inject<(photo: string) => void>('openPhoto')

onMounted(() => {
  fetchActivities()
})
</script>

<template>
  <section class="activities">
    <p class="activities__header">
      <span>Чем </span>
      <span>заняться</span>
    </p>
    <div class="activities__header--underline"></div>

    <ul>
      <li v-for="act in activitiesList" class="activity-card">
        <div class="activity-card__picture-block">
          <img :src="act.picture" />
          <div class="activity-card__picture-block--pill">{{ act.where }}</div>
        </div>

        <div class="activity-card__info-block">
          <div class="activity-card__info-block--header">
            <p>{{ act.title }}</p>
            <button
              class="activity-card__info-block--header-button"
              @click="openPhoto?.(act.picture)"
            >
              <Icons name="arrow-right" />
            </button>
          </div>
          <p class="activity-card__info-block--main">{{ act.description }}</p>
          <div class="activity-card__info-block--footer">
            <div class="activity-card__info-block--footer-pill">
              <Icons name="time" /> {{ act.duration }}
            </div>
            <div class="activity-card__info-block--footer-pill">
              <Icons name="placemark" /> {{ act.location }}
            </div>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<style lang="scss">
.activities {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Inter';
  transform: translateX(4px);

  &:first-child {
    align-items: flex-start;
  }
}

.activities__header {
  font-family: 'Cormorant Garamond';
  font-size: 40px;
  color: var(--text-color-2);
  font-style: italic;
  margin-bottom: 20px;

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
    margin-bottom: 30px;
  }
}

.activity-card {
  width: 300px;
  background-color: var(--color-4);
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;

  @media (min-width: 678px) {
    flex-direction: row;
    width: 600px;
    height: 260px;
  }

  @media (min-width: 1440px) {
    width: 1000px;
    height: 260px;
  }

  @media (min-width: 1920px) {
    width: 1400px;
    height: 260px;
  }
}

.activity-card + .activity-card {
  margin-top: 40px;
}

.activity-card__picture-block {
  position: relative;

  & img {
    object-fit: cover;
    height: 200px;
    width: 100%;
    background: rbga(239, 231, 215, 1);
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
    transition: 0.3s;

    &:hover {
      transform: scale(1.05);
    }
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to top, rgba(41, 32, 20, 0.768), transparent);
    pointer-events: none;
    border-radius: inherit;
    z-index: 2;
  }

  .activity-card__picture-block--pill {
    position: absolute;
    bottom: 10px;
    left: 10px;
    background-color: rgb(175, 147, 113);
    padding: 8px;
    color: var(--color-3);
    border-radius: 12px;
    font-size: 10px;
    z-index: 3;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  @media (min-width: 678px) {
    & img {
      height: 260px;
      width: 240px;
      border-top-right-radius: 0;
    }
  }

  @media (min-width: 1440px) {
    & img {
      height: 260px;
      width: 400px;
    }
  }

  @media (min-width: 1920px) {
    & img {
      height: 260px;
      width: 460px;
    }
  }
}

.activity-card__info-block {
  margin: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  color: var(--text-color-2);

  @media (min-width: 1440px) {
    width: 100%;
    padding: 30px;
  }

  @media (min-width: 1920px) {
    padding: 60px;
  }
}

.activity-card__info-block--header {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: var(--text-color-1);
  font-family: 'Cormorant Garamond';
  font-size: 30px;
}

.activity-card__info-block--header-button {
  background-color: var(--color-6);
  color: var(--text-color-2);
  width: 40px;
  aspect-ratio: 1;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translate(10px, -10px);

  &:hover {
    opacity: 0.7;
  }
}

.activity-card__info-block--main {
  line-height: 1.5;
  font-size: 14px;
  margin: 10px 0 20px 0;
}

.activity-card__info-block--footer {
  display: flex;
  flex-direction: row;
}

.activity-card__info-block--footer-pill {
  padding: 0 20px;
  border: 1px solid var(--color-7);
  color: var(--text-color-2);
  background-color: var(--color-5);
  padding: 10px 14px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  font-size: 12px;

  & svg {
    margin-right: 8px;
  }
}

.activity-card__info-block--footer-pill + .activity-card__info-block--footer-pill {
  margin-left: 10px;
}
</style>
