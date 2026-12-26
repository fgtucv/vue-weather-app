<script setup lang="ts">
import { computed } from 'vue'
import type { ForecastResponse } from '../../../api/weather/weather.raw'
import { getIconName } from '../../../utils/getIconName'
import WeatherIcon from '../../WeatherIcon.vue'

const props = defineProps<{ data: ForecastResponse }>()

const labels = computed(() => props.data.list.slice(0, 8).map(item => ({
  timestamp: item.dt,
  time: String(new Date(item.dt * 1000).getHours()).padStart(2, '0') + ':00',
  icon: getIconName(item.weather[0].icon),
})))
</script>

<template>
  <ul class="mt-2 flex justify-between px-5 sm:mt-4">
    <li
      v-for="label in labels"
      :key="label.timestamp"
      class="flex w-[clamp(28px,9vw,56px)] py-1 -mx-[clamp(14px,4.5vw,28px)] shrink-0 flex-col items-center gap-1 rounded-xl text-muted transition duration-200 hover:bg-ink/5 hover:text-ocean motion-safe:hover:-translate-y-0.5 sm:gap-3"
    >
      <WeatherIcon :condition="label.icon" class="size-[clamp(28px,9vw,56px)] max-w-none" />
      <span class="text-[clamp(10px,2.7vw,15px)] font-bold tabular-nums">
        {{ label.time }}
      </span>
    </li>
  </ul>
</template>
