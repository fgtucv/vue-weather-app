<script setup lang="ts">
import type { MeteoconName } from '../../../utils/getIconName'
import WeatherIcon from '../../WeatherIcon.vue'

defineProps<{
  hour: string
  condition: MeteoconName
}>()
</script>

<template>
  <li class="flex-col items-center gap-5">
    <WeatherIcon :condition="condition" class="hidden size-11 lg:block" />
    <time class="text-xs font-semibold text-muted lg:text-base">{{ hour }}</time>
  </li>
</template>
