<script setup lang="ts">
import WeatherIcon from '../../WeatherIcon.vue'

defineProps<{
  hour: string
  condition: 'sun' | 'partly' | 'cloud' | 'rain'
}>()
</script>

<template>
  <li class="flex-col items-center gap-5">
    <WeatherIcon :condition="condition" class="hidden size-11 lg:block" />
    <time class="text-xs font-semibold text-muted lg:text-base">{{ hour }}</time>
  </li>
</template>
