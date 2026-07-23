<script lang="ts" setup>
import { ref } from 'vue'
import Icons from './Icons.vue'

defineProps<{
  activeSection: string
}>()

const emit = defineEmits<{
  (e: 'click', value: string): void
}>()

const handleClick = (section: string) => {
  emit('click', section)
}
</script>

<template>
  <aside>
    <nav>
      <ul class="sidebar__ul">
        <li
          class="sidebar__item"
          :class="{ 'sidebar__item--active': activeSection === 'calendar' }"
          @click="handleClick('calendar')"
        >
          <span
            class="sidebar__icon"
            :class="{ 'sidebar__icon--active': activeSection === 'calendar' }"
          >
            <Icons name="calendar" />
          </span>
          <span class="sidebar__item--text">Календарь</span>
        </li>
        <li class="sidebar__item--line">|</li>
        <li
          class="sidebar__item"
          :class="{ 'sidebar__item--active': activeSection === 'activities' }"
          @click="handleClick('activities')"
        >
          <span
            class="sidebar__icon"
            :class="{ 'sidebar__icon--active': activeSection === 'activities' }"
          >
            <Icons name="activities" />
          </span>
          <span class="sidebar__item--text">Чем заняться</span>
        </li>
        <li class="sidebar__item--line">|</li>
        <li
          class="sidebar__item"
          :class="{ 'sidebar__item--active': activeSection === 'food' }"
          @click="handleClick('food')"
        >
          <span
            class="sidebar__icon"
            :class="{ 'sidebar__icon--active': activeSection === 'food' }"
          >
            <Icons name="food" />
          </span>
          <span class="sidebar__item--text">Где перекусить</span>
        </li>
        <li class="sidebar__item--line">|</li>
        <li
          class="sidebar__item"
          :class="{ 'sidebar__item--active': activeSection === 'places' }"
          @click="handleClick('places')"
        >
          <span
            class="sidebar__icon"
            :class="{ 'sidebar__icon--active': activeSection === 'places' }"
          >
            <Icons name="places" />
          </span>
          <span class="sidebar__item--text">Места для прогулок</span>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<style lang="scss">
aside {
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--color-1);
  position: absolute;
  z-index: 100;
}

nav {
  width: 100%;
}

.sidebar__ul {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.sidebar__icon {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  color: var(--color-1);

  &--active {
    color: var(--color-3);
  }
}

.sidebar__item {
  background-color: var(--text-color-4);
  border: 1px solid var(--color-1);
  border-radius: 25px;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: var(--box-shadow);
  transition:
    width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-radius 0.3s ease,
    background-color 0.3s ease;

  &:hover {
    width: 220px;
    border-radius: 25px;
    overflow: hidden;
    white-space: nowrap;
  }

  &--line {
    font-size: 18px;
    line-height: 1;
    margin: 4px 0 4px 24px;
    font-weight: 600;
  }

  &--text {
    display: none;
    transform: translateX(-10px);
    transition: transform 0.3s ease;
    padding-right: 15px;
    font-size: 14px;
    font-weight: 600;
  }

  &--active {
    background-color: var(--color-1);
    color: var(--color-3);
  }

  &:hover .sidebar__item--text {
    display: inline;
  }
}

.sidebar__item:hover .sidebar__item--text {
  opacity: 1;
  transform: translateX(0);
}
</style>
