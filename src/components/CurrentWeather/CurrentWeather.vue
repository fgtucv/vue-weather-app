<script setup lang="ts">
import { computed, onMounted } from 'vue';
import WeatherIcon from '../WeatherIcon.vue'
import { storeToRefs } from 'pinia';
import { useWeatherStore } from '../../stores/weather.ts';
import { getFormattedDate } from '../../utils/getFormattedDate.ts';
import { getIconName } from '../../utils/getIconName.ts';

const weatherStore = useWeatherStore();

const { current } = storeToRefs(weatherStore);
const iconCode = computed(() => current.value.data?.weather.at(-1)?.icon)

onMounted(() => {
  weatherStore.loadWeather('Kyiv')
})
</script>

<template>
  <section class="relative rounded-[28px] bg-ocean px-6 py-5 text-white lg:px-10 lg:py-7">
    <h2 class="text-2xl lg:text-[28px]">
      {{ current.data?.name }}
      <span class="hidden lg:inline">
        , {{ current.data?.sys.country }}
      </span>
    </h2>
    <p v-if="current.data?.dt" class="hidden lg:block">
      {{ getFormattedDate(current.data?.dt) }}
    </p>
    <p v-if="current.data?.main.temp"
      class="my-5 text-[min(26vw,104px)] leading-[1.1] font-bold lg:mt-6 lg:mb-0 lg:text-[148px]">
      {{ Math.round(current.data?.main.temp) }}°
    </p>
    <WeatherIcon v-if="iconCode" :condition="getIconName(iconCode)"
      class="absolute top-1/2 right-7 w-[33%] max-w-52 -translate-y-1/2 lg:right-[9%]" />
    <p class="mb-5 lg:mb-0 lg:text-xl lg:font-bold">
      <strong v-if="current.data?.weather.at(-1)" class="text-lg lg:text-xl">
        {{ current.data?.weather.at(-1)?.main  }}
      </strong>
      <span class="hidden lg:inline">, </span>
      <span v-if="current.data?.main.feels_like" class="mt-2 block first-letter:uppercase lg:inline">
        feels like {{ Math.round(current.data?.main.feels_like) }}°
      </span>
    </p>
  </section>
</template>
