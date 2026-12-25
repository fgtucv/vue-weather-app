<script setup lang="ts">
import type { MeteoconName } from '../../../utils/getIconName'
import WeatherIcon from '../../WeatherIcon.vue'

defineProps<{
  day: string
  condition: MeteoconName
  low: number
  high: number
  start: string
  width: string
}>()
</script>

<template>
  <li class="flex items-center gap-2 font-bold xl:gap-3">
    <span class="w-[25%]">{{ day }}</span>
    <WeatherIcon :condition="condition" class="size-8 shrink-0" />
    <span class="w-7 text-right font-normal text-muted">{{ low }}°</span>
    <span aria-hidden="true" class="h-1.5 flex-1 rounded-full bg-[#d1e3ee]">
      <span class="block h-full rounded-full bg-[#086cb7]" :style="{ marginLeft: start, width }"></span>
    </span>
    <span class="w-8 text-right">{{ high }}°</span>
  </li>
</template>
