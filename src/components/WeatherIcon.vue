<script setup lang="ts">
import sun from '@meteocons/svg/flat/clear-day.svg'
import cloud from '@meteocons/svg/flat/cloudy.svg'
import partly from '@meteocons/svg/flat/partly-cloudy-day.svg'
import rain from '@meteocons/svg/flat/partly-cloudy-day-rain.svg'

const icons = { sun, cloud, partly, rain }

defineProps<{ condition: keyof typeof icons }>()
</script>

<template>
  <img :src="icons[condition]" alt="" />
</template>
