<script lang="ts" setup>
import Icons from './Icons.vue'

const props = defineProps<{
  picture: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div class="photo-modal__overlay">
    <div class="photo-modal">
      <img :src="props.picture" />
      <button @click="$emit('close')" class="photo-modal__button">
        <Icons name="close" />
      </button>
    </div>
  </div>
</template>

<style lang="scss">
.photo-modal__overlay {
  z-index: 10;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.photo-modal {
  width: 300px;
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
  border-radius: 20px;
  overflow: hidden;
  position: relative;

  & img {
    width: 300px;
  }

  @media (min-width: 480px) {
    width: 460px;

    & img {
      width: 460px;
      max-height: 90vh;
    }
  }

  @media (min-width: 1024px) {
    width: 600px;

    & img {
      width: 600px;
    }
  }

  @media (min-width: 1920px) {
    width: 900px;

    & img {
      width: 900px;
    }
  }
}

.photo-modal__button {
  position: absolute;
  top: 0px;
  right: 0px;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;

  & svg {
    color: var(--color-3);
  }

  &:hover {
    opacity: 0.6;
  }

  @media (min-width: 1440px) {
    padding: 20px;

    & svg {
      width: 40px;
      height: 40px;
    }
  }

  @media (min-width: 1920px) {
    padding: 20px;

    & svg {
      width: 50px;
      height: 50px;
    }
  }
}
</style>
