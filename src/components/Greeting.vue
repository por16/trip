<script lang="ts" setup>
import Icons from './Icons.vue'
</script>

<template>
  <section class="greeting">
    <div class="greeting__content">
      <div class="greeting__content--left">
        <header class="greeting__header">
          <span>Привет, </span>
          <span>солнышко</span>
          <span>!</span>
        </header>
        <div class="greeting__header--underline"></div>
        <article class="greeting__article">
          <p class="greeting__article--pill">Идея</p>
          <p class="greeting__article--text">
            Ты уже раз сто спросил меня что мы будем делать в Калининграде, и я решила подойти к
            этому вопросу творчески. Поэтому я сделала для нас этот сайт, чтобы там не пришлось
            помнить почти придумывать.
          </p>
          <div class="greeting__article--dot">
            <Icons name="dot" />
          </div>
        </article>
        <article class="greeting__article">
          <p class="greeting__article--pill">Разделы</p>
          <p class="greeting__article--text">
            На этом сайте есть разделы, которые помогут нам в любой момент времени быстро выбирать
            что-то по настроению. Тут есть специальный раздел с календарем, в котором ты можешь
            смотреть день за днём, что мы будем делать.
          </p>
          <div class="greeting__article--dot">
            <Icons name="dot" />
          </div>
        </article>
        <article class="greeting__article">
          <p class="greeting__article--pill">Навигация</p>
          <p class="greeting__article--text">
            Я подготовила тебе 3 специальных раздела: чем заняться, где поесть и где погулять. Чтобы
            в любой момент можно было выбрать что и куда идти.
          </p>
          <div class="greeting__article--dot">
            <Icons name="dot" />
          </div>
        </article>
        <article class="greeting__article">
          <p class="greeting__article--pill">Отзыв</p>
          <p class="greeting__article--text">
            Если тебе понравится моя работа, я создам мобильную версию, чтобы мы могли пользоваться
            там с телефона.
          </p>
          <div class="greeting__article--dot">
            <Icons name="dot" />
          </div>
        </article>
      </div>
      <div class="greeting__content--right">
        <img src="/public/images/greeting.jpg" />
        <article class="greeting__article-right">
          "Планировать абсолютно всё заранее бессмысленно — мы будем отталкиваться от настроения или
          погоды."
        </article>
        <div class="greeting__cards">
          <div class="greeting__card">
            <p>4</p>
            <p>раздела</p>
          </div>
          <div class="greeting__card">
            <p>14</p>
            <p>дней</p>
          </div>
          <div class="greeting__card">
            <p>∞</p>
            <p>воспоминаний</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.greeting {
  font-family: 'Inter', sans-serif;
}

.greeting__content {
  display: flex;
  flex-direction: column;

  &--left,
  &--right {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &--right {
    font-family: 'Cormorant Garamond';

    & img {
      width: 300px;
      align-self: center;
      border-radius: 20px;
      box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
      margin-bottom: 40px;
    }
  }

  @media (min-width: 480px) {
    &--right {
      & img {
        width: 400px;
      }
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;

    &--right {
      margin-left: 80px;
    }
  }
}

.greeting__header {
  font-family: 'Cormorant Garamond';
  font-size: 30px;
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
    margin-bottom: 30px;
  }

  @media (min-width: 678px) {
    font-size: 40px;
  }
}

.greeting__article {
  background-color: var(--color-4);
  padding: 30px 20px;
  border-radius: 20px;
  box-shadow: 1px 1px 15px 3px rgba(197, 168, 130, 0.4);
  width: 300px;
  color: var(--text-color-3);
  word-spacing: 3px;
  position: relative;
  margin-bottom: 30px;

  &--pill {
    display: inline-block;
    background-color: var(--color-5);
    color: var(--text-color-2);
    padding: 4px 8px;
    border-radius: 8px;
    margin-bottom: 20px;
    text-transform: uppercase;
    font-size: 14px;
  }

  &--dot svg {
    position: absolute;
    top: 4px;
    right: 4px;
    color: rgb(224, 206, 184);
  }

  @media (min-width: 480px) {
    max-width: 400px;
    width: 100%;
  }

  @media (min-width: 678px) {
    max-width: 500px;
    width: 100%;
  }

  @media (min-width: 1024px) {
    max-width: 40vw;
  }

  @media (min-width: 1440px) {
    max-width: 700px;
  }
  @media (min-width: 1440px) {
    max-width: 1000px;
  }
}

.greeting__article-right {
  background-color: rgb(233, 220, 200);
  padding: 30px 20px;
  border-radius: 20px;
  max-width: 580px;
  color: var(--text-color-3);
  font-style: italic;
  line-height: 2;
  border: var(--border);
}

.greeting__cards {
  width: 300px;
  margin-top: 40px;
  display: flex;
  flex-direction: row;

  @media (min-width: 480px) {
    max-width: 440px;
    width: 100%;
  }
}

.greeting__card + .greeting__card {
  margin-left: 20px;
}

.greeting__card {
  background-color: var(--color-4);
  padding: 30px 20px;
  border-radius: 20px;
  color: var(--text-color-2);
  border: var(--border);
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 14px;

  &:last-child {
    width: 90px;
  }

  & p {
    &:first-child {
      font-size: 20px;
      margin-bottom: 8px;
    }
  }

  @media (min-width: 480px) {
    max-width: 130px;
    width: 100%;
  }

  &:last-child {
    max-width: 140px;
    width: 100%;
  }
}
</style>
