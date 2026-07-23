<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import Icons from './Icons.vue'
import vTooltip from '@/directives/Tooltip.ts'

interface Date {
  value: number
  weekday: string
  filled: boolean
  message: string
}

const calendarDays = ref<Date[]>([])
const error = ref<string | null>(null)

const fetchCalendar = async () => {
  try {
    const response = await fetch('/calendar.json')
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }
    calendarDays.value = await response.json()
    loadFromLocalStorage()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
  }
}

const loadFromLocalStorage = () => {
  const saved = localStorage.getItem('calendarData')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      calendarDays.value = calendarDays.value.map((day) => {
        const savedDay = parsed.find((d: Date) => d.value === day.value)
        return savedDay ? { ...day, message: savedDay.message } : day
      })
    } catch (err) {}
  }
}

const saveToLocalStorage = () => {
  localStorage.setItem('calendarData', JSON.stringify(calendarDays.value))
}

const isAnyDayOpened = ref(false)
const openedDay = ref<number>()
const openedWeekday = ref('')
const openedDayMessage = ref('')
const openedDayFilled = ref(false)
const onEdit = ref(false)

const openDay = (day: { value: number; weekday: string; filled: boolean; message: string }) => {
  isAnyDayOpened.value = true
  openedDay.value = day.value
  openedWeekday.value = day.weekday
  openedDayFilled.value = day.filled
  openedDayMessage.value = day.message
  onEdit.value = false
}

const saveDayMessage = () => {
  if (openedDay.value === null) return
  const index = calendarDays.value.findIndex((d) => d.value === openedDay.value)
  if (index === -1) return

  const day = calendarDays.value[index]
  if (day) {
    day.message = openedDayMessage.value
    saveToLocalStorage()
    onEdit.value = false
  }
}

const cancelEdit = () => {
  if (openedDay.value === null) return
  const day = calendarDays.value.find((d) => d.value === openedDay.value)
  if (day) {
    openedDayMessage.value = day.message
  }
  onEdit.value = false
}
const closePreview = () => {
  isAnyDayOpened.value = false
}

onMounted(() => {
  fetchCalendar()
})
</script>

<template>
  <section class="calendar__wrapper">
    <ul class="calendar">
      <li class="calendar__card">
        <img src="/public/images/calendar.jpg" alt="Изображение моря" />
      </li>
      <li
        v-for="index of calendarDays"
        :class="{ calendar__card: true, 'calendar__card--filled': index.filled === true }"
        @click="openDay(index)"
      >
        <div class="calendar__card--day">{{ index.value }}</div>
        <div class="calendar__card--weekday">{{ index.weekday }}</div>
      </li>
    </ul>

    <div class="calendar__day-preview" v-if="isAnyDayOpened">
      <div class="day-preview__date" :class="{ 'day-preview__date--filled': openedDayFilled }">
        {{ openedDay }} августа
      </div>
      <p class="day-preview__day">{{ openedWeekday }}</p>
      <p
        class="day-preview__message"
        :class="{ 'day-preview__message--blank': !openedDayFilled }"
        v-if="!onEdit"
      >
        {{ openedDayMessage || 'Тут еще ничего не запланировано!' }}
      </p>
      <textarea
        rows="5"
        cols="5"
        v-if="onEdit"
        type="textarea"
        v-model="openedDayMessage"
        class="day-preview__message-edit"
        :class="{ 'day-preview__message-edit--blank': !openedDayFilled }"
      />

      <button
        v-if="!onEdit"
        v-tooltip="'Редактировать'"
        class="day-preview__icons day-preview__icons--left"
        :class="{ 'day-preview__icons--filled': !openedDayFilled }"
        @click="onEdit = true"
      >
        <Icons name="edit" />
      </button>
      <button
        v-if="!onEdit"
        v-tooltip="'Закрыть'"
        class="day-preview__icons day-preview__icons--right"
        :class="{ 'day-preview__icons--filled': !openedDayFilled }"
        @click="isAnyDayOpened = false"
      >
        <Icons name="close" />
      </button>

      <button
        v-if="onEdit"
        v-tooltip="'Сохранить'"
        @click="saveDayMessage"
        class="edit-preview__icons edit-preview__icons--right"
        :class="{ 'edit-preview__icons--filled': !openedDayFilled }"
      >
        <Icons name="done" />
      </button>
      <button
        v-if="onEdit"
        v-tooltip="'Отменить редактирование'"
        @click="cancelEdit"
        class="edit-preview__icons edit-preview__icons--left"
        :class="{ 'edit-preview__icons--filled': !openedDayFilled }"
      >
        <Icons name="close" />
      </button>
    </div>
  </section>
</template>

<style lang="scss">
.calendar__wrapper {
  width: 100%;
  height: 100%;
  padding: 40px;
  display: flex;
}

.calendar {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 40px;
}

.calendar__card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 2px solid var(--color-1);
  cursor: pointer;
  border-radius: 20px;
  overflow: hidden;
  background-color: var(--color-3);
  transition:
    transform 0.3s ease,
    z-index 0s;

  &:first-child {
    grid-column: 1 / 6;
  }

  img {
    max-width: 100%;
    object-fit: cover;
    cursor: default;
  }

  &:not(:first-child):hover {
    transform: scale(1.1);
    z-index: 5;
  }

  &--weekday {
    font-size: 12px;
    margin: 8px 0 0 0;
  }
}

.calendar__card--day {
  width: 40px;
  aspect-ratio: 1;
  border-radius: 50%;
  background-color: var(--color-2);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.3s ease;
}

.calendar__card--filled .calendar__card--day {
  background-color: var(--color-1);
}

.calendar__day-preview {
  width: 20vw;
  height: 100%;
  border: 2px solid var(--color-1);
  background-color: var(--color-3);
  border-radius: 20px;
  margin-left: 40px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.day-preview__date {
  font-size: 24px;
  color: var(--text-color-5);
  align-self: center;

  &--filled {
    color: var(--text-color-2);
  }
}

.day-preview__day {
  font-size: 14px;
  color: var(--text-color-3);
  align-self: center;
  margin-top: 8px;

  &::first-letter {
    text-transform: lowercase;
  }
}

.day-preview__message,
.day-preview__message-edit {
  font-size: 14px;
  margin-top: 100px;
  color: var(--text-color-1);
  border: 2px dashed var(--color-1);
  padding: 20px;
  border-radius: 20px;

  &--blank {
    border: 2px dashed var(--color-2);
    padding: 20px;
    border-radius: 20px;
    color: var(--text-color-3);
  }
}

.day-preview__message-edit {
  resize: vertical;
  outline: none;
}

.day-preview__icons,
.edit-preview__icons {
  position: absolute;
  cursor: pointer;
  top: 20px;
  color: var(--text-color-2);

  &--filled {
    color: var(--text-color-5);
  }

  &:hover {
    opacity: 0.6;
  }

  &--left {
    left: 20px;
  }

  &--right {
    right: 20px;
  }
}
</style>
