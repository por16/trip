<script lang="ts" setup>
import Icons from './Icons.vue'

interface Place {
  id: number
  name: string
  coordinates: [number, number]
  description: string
  picture: string
}

const props = defineProps<{
  place: Place
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div class="modal__wrapper">
    <div class="modal">
      <img
        :src="props.place.picture"
        class="modal__background"
        alt="Изображение места"
        width="500"
        height="500"
      />
      <div class="modal__overlay-dark">
        <div class="modal__content">
          <p>{{ props.place.name }}</p>
        </div>
      </div>
      <button class="modal__close-button" @click="$emit('close')">
        <Icons name="close" />
      </button>
    </div>
  </div>
</template>

<style lang="scss">
.modal__wrapper {
  position: fixed;
  top: 0;
  left: 0px;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  position: relative;
  width: 300px;
  height: 500px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--box-shadow);
  background-color: var(--color-3);
  border: 2px solid var(--color-3);

  @media (min-width: 480px) {
    width: 400px;
  }

  @media (min-width: 768px) {
    width: 500px;
  }
}

.modal__background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal__overlay-dark {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1;
}

.modal__content {
  position: relative;
  z-index: 2;
  color: white;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  & p {
    border: 2px solid var(--color-3);
    padding: 10px 14px;
    letter-spacing: 3px;
  }
}

.modal__close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  color: var(--color-3);
  z-index: 2;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
}
</style>
