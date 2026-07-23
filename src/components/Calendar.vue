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
    const response = await fetch('./calendar.json')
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

const openedDay = ref<number>(1)
const openedWeekday = ref('Суббота')
const openedDayMessage = ref('Тут мы еще будем в Казани, собирать вещи и готовиться к поездке')
const openedDayFilled = ref(true)
const onEdit = ref(false)

const openDay = (day: { value: number; weekday: string; filled: boolean; message: string }) => {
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

onMounted(() => {
  fetchCalendar()
})
</script>

<template>
  <section class="calendar__wrapper">
    <div class="calendar-header">
      <img src="/public/images/calendar.jpg" alt="Изображение моря" />
      <div class="calendar-header__day-plan">
        <div
          class="calendar-header__day-plan--edit"
          @click="onEdit = true"
          v-if="!onEdit"
          v-tooltip="'Редактировать'"
        >
          <Icons name="edit" />
        </div>
        <div
          class="calendar-header__day-plan--save-right"
          @click="saveDayMessage"
          v-if="onEdit"
          v-tooltip="'Сохранить'"
        >
          <Icons name="done" />
        </div>
        <div
          class="calendar-header__day-plan--save-left"
          @click="cancelEdit"
          v-if="onEdit"
          v-tooltip="'Отменить редактирвоание'"
        >
          <Icons name="close" />
        </div>

        <p class="calendar-header__day-plan--date">
          <span>{{ openedDay }}</span>
          <span> августа</span>
        </p>
        <p class="calendar-header__day-plan--weekday">{{ openedWeekday }}</p>
        <p class="calendar-header__day-plan--message" v-if="!onEdit">
          {{ openedDayMessage || 'Тут еще ничего не запланировано!' }}
        </p>
        <textarea
          v-if="onEdit"
          rows="5"
          class="calendar-header__day-plan--input"
          v-model="openedDayMessage"
        />
      </div>
    </div>

    <div class="calendar">
      <div class="calendar__weekdays">
        <div class="calendar__card--top">пн</div>
        <div class="calendar__card--top">вт</div>
        <div class="calendar__card--top">ср</div>
        <div class="calendar__card--top">чт</div>
        <div class="calendar__card--top">пт</div>
        <div class="calendar__card--top">сб</div>
        <div class="calendar__card--top">вс</div>
      </div>

      <ul class="calendar__inner">
        <li
          v-for="day in calendarDays"
          :key="day.value"
          class="calendar__card"
          :class="{
            'calendar__card--chosen': openedDay === day.value,
            'calendar__card--filled': day.filled,
          }"
          @click="openDay(day)"
        >
          {{ day.value }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.calendar__wrapper {
  width: 100%;
  height: 100%;
  padding: 40px;
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;
  font-family: 'Cormorant Garamond';
}

.calendar-header {
  display: flex;
  flex-direction: row;
  height: 200px;
  margin-bottom: 40px;

  & img {
    width: 55vw;
    border-radius: 20px;
    object-fit: cover;
    box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
    margin-right: 30px;
  }
}

.calendar-header__day-plan {
  flex: 1;
  background-color: var(--color-4);
  display: flex;
  flex-direction: column;
  padding: 30px;
  border-radius: 20px;
  position: relative;
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);

  &--edit {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: var(--color-5);
    padding: 8px;
    border-radius: 50%;
    color: var(--text-color-2);
    cursor: pointer;

    &:hover {
      opacity: 0.8;
    }
  }

  &--save-left,
  &--save-right {
    position: absolute;
    top: 10px;
    padding: 8px;
    color: var(--text-color-2);
    cursor: pointer;

    &:hover {
      opacity: 0.7;
    }

    & svg {
      height: 20px;
      width: 20px;
    }
  }

  &--save-left {
    right: 46px;
  }

  &--save-right {
    right: 10px;
  }

  &--date {
    font-style: italic;
    color: var(--text-color-2);
    font-size: 20px;
    line-height: 2;

    & span:first-child {
      font-style: normal;
      font-size: 32px;
      font-weight: 600;
      color: var(--text-color-1);
      line-height: 1;
    }
  }

  &--weekday {
    font-family: 'Inter';
    text-transform: uppercase;
    font-size: 14px;
    letter-spacing: 2px;
    color: var(--text-color-3);
    margin-bottom: 16px;
  }

  &--input {
    background-color: transparent;
    outline: none;
    resize: vertical;
    width: 100%;
    border: 1px solid var(--text-color-2);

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
}

.calendar {
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
  background-color: var(--color-4);
  margin-bottom: 40px;
  padding: 30px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
}

.calendar__weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(1, 1fr);
  gap: 4px;

  & div {
    &:nth-child(1),
    &:nth-child(2),
    &:nth-child(3),
    &:nth-child(4),
    &:nth-child(5) {
      font-family: 'Inter';
      color: var(--text-color-2);
    }

    &:nth-child(6),
    &:nth-child(7) {
      font-family: 'Inter';
      color: var(--text-color-3);
    }
  }
}

.calendar__card {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60px;
  cursor: pointer;
  border-radius: 20px;
  font-size: 20px;
  transition: 0.3s;

  &--top {
    cursor: default;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 60px;
  }

  &--filled {
    background-color: var(--color-5);
  }

  &--chosen {
    background-color: var(--color-1);
    color: var(--color-3);
  }

  &:hover {
    transform: scale(1.05);
  }
}

.calendar__inner {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 4px;
  margin-top: 4px;

  & li:first-child {
    grid-column-start: 6;
  }
}
</style>
