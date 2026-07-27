<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import Icons from './Icons.vue'

const route = useRoute()

const isVisible = ref(true)
let lastScrollY = 0

function handleScroll() {
  const currentScrollY = window.scrollY
  if (currentScrollY > lastScrollY && isVisible.value) {
    isVisible.value = false
  } else if (currentScrollY < lastScrollY && !isVisible.value) {
    isVisible.value = true
  }
  if (currentScrollY === 0) {
    isVisible.value = true
  }
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <aside>
    <nav>
      <ul class="sidebar__ul" :class="{ 'sidebar--hidden': !isVisible }">
        <li class="sidebar__item" :class="{ 'sidebar__item--active': route.path === '/calendar' }">
          <router-link to="/calendar" class="sidebar__link">
            <span class="sidebar__icon">
              <Icons name="calendar" />
            </span>
            <span class="sidebar__item--text">Календарь</span>
          </router-link>
        </li>

        <li class="sidebar__item--line">—</li>

        <li
          class="sidebar__item"
          :class="{ 'sidebar__item--active': route.path === '/activities' }"
        >
          <router-link to="/activities" class="sidebar__link">
            <span class="sidebar__icon">
              <Icons name="activities" />
            </span>
            <span class="sidebar__item--text">Чем заняться</span>
          </router-link>
        </li>

        <li class="sidebar__item--line">—</li>

        <li class="sidebar__item" :class="{ 'sidebar__item--active': route.path === '/food' }">
          <router-link to="/food" class="sidebar__link">
            <span class="sidebar__icon">
              <Icons name="food" />
            </span>
            <span class="sidebar__item--text">Где перекусить</span>
          </router-link>
        </li>

        <li class="sidebar__item--line">—</li>

        <li class="sidebar__item" :class="{ 'sidebar__item--active': route.path === '/places' }">
          <router-link to="/places" class="sidebar__link">
            <span class="sidebar__icon">
              <Icons name="places" />
            </span>
            <span class="sidebar__item--text">Места для прогулок</span>
          </router-link>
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
  transition: transform 0.3s ease;

  @media (min-width: 1024px) {
    z-index: 100;
  }
}

nav {
  width: 100%;
}

.sidebar__ul {
  display: flex;
  flex-direction: row;
  align-items: center;

  @media (min-width: 1024px) {
    flex-direction: column;
    align-items: flex-start;
  }
}

.sidebar--hidden {
  transform: translateY(-100%);
  @media (min-width: 1024px) {
    transform: translateY(0);
  }
}

.sidebar__link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
  width: 100%;
  height: 100%;
  padding: 0;
}

.sidebar__icon {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  color: var(--color-1);
  flex-shrink: 0;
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
  overflow: hidden;
  white-space: nowrap;

  @media (min-width: 1024px) {
    &:hover {
      width: 220px;
    }
  }

  &--line {
    font-size: 18px;
    line-height: 1;
    margin: 0 6px;
    font-weight: 600;
    color: var(--color-1);

    @media (min-width: 1024px) {
      margin: 4px 0 4px 19px;
      transform: rotate(90deg);
    }
  }

  &--text {
    display: none;
    transform: translateX(-10px);
    transition: transform 0.3s ease;
    padding-right: 15px;
    font-size: 14px;
    font-weight: 600;
    color: var(--color-1);
  }

  &:hover .sidebar__item--text {
    display: inline;
  }

  &--active {
    background-color: var(--color-1);
    border-color: var(--color-1);

    .sidebar__icon {
      color: var(--color-3);
    }

    .sidebar__item--text {
      color: var(--color-3);
    }
  }
}

.sidebar__item:hover .sidebar__item--text {
  opacity: 1;
  transform: translateX(0);
}
</style>
