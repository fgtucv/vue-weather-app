<script setup lang="ts">
import WeatherIcon from '../WeatherIcon.vue'
</script>

<template>
  <section class="relative rounded-[28px] bg-ocean px-6 py-5 text-white lg:px-10 lg:py-7">
    <h2 class="text-2xl lg:text-[28px]">Баракальдо<span class="hidden lg:inline">, Іспанія</span></h2>
    <p class="hidden lg:block">Середа, 23 грудня, <time>14:20</time></p>
    <p class="my-5 text-[min(26vw,104px)] leading-[1.1] font-bold lg:mt-6 lg:mb-0 lg:text-[148px]">14°</p>
    <WeatherIcon condition="partly" class="absolute top-1/2 right-7 w-[33%] max-w-52 -translate-y-1/2 lg:right-[9%]" />
    <p class="mb-5 lg:mb-0 lg:text-xl lg:font-bold">
      <strong class="text-lg lg:text-xl">Мінлива хмарність</strong><span class="hidden lg:inline">, </span>
      <span class="mt-2 block first-letter:uppercase lg:inline">відчувається як 13°</span>
    </p>
  </section>
</template>
