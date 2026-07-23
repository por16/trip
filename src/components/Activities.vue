<script lang="ts" setup>
import { ref, onMounted } from 'vue'

interface Activity {
  title: string
  picture: string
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

onMounted(() => {
  fetchActivities()
})
</script>

<template>
  <section class="activities">
    <ul class="activities__inner">
      <li v-for="item in activitiesList" class="activity-card">
        <img
          :src="item.picture"
          class="activity-card__picture"
          alt="ИЗображение занятия"
          width="140"
          height="200"
        />
        <div>
          <p class="activity-card__title">{{ item.title }}</p>
          <p class="activity-card__desc">{{ item.description }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style lang="scss">
.activities {
  background-color: var(--color-4);
  border: 2px solid var(--color-1);
  width: 85vw;
  height: 70vh;
  border-radius: 30px;
  padding: 40px;
}

.activities__inner {
  overflow-y: auto;
  width: 100%;
  height: 100%;
  padding: 8px 8px 20px 0;
  border-top: 1px solid var(--color-1);
  border-bottom: 1px solid var(--color-1);

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(193, 154, 107, 0.1);
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-1);
    border-radius: 10px;
  }
}

.activity-card {
  border: 2px solid var(--color-1);
  color: var(--text-color-2);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(0.99);
  }
}

.activity-card + .activity-card {
  margin-top: 20px;
}

.activity-card__picture {
  width: 140px;
  height: 200px;
  margin-right: 20px;
  border: 2px solid var(--color-1);
}

.activity-card__title {
  font-size: 28px;
  font-weight: 500;
  margin-bottom: 20px;
}

.activity-card__desc {
  font-size: 14px;
  color: var(--text-color-3);
}
</style>
