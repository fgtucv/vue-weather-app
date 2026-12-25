<script setup lang="ts">
import { computed } from 'vue'
import type { MeteoconName } from '../utils/getIconName'

import clearDay from '@meteocons/svg/flat/clear-day.svg'
import clearNight from '@meteocons/svg/flat/clear-night.svg'
import partlyCloudyDay from '@meteocons/svg/flat/partly-cloudy-day.svg'
import partlyCloudyNight from '@meteocons/svg/flat/partly-cloudy-night.svg'
import cloudy from '@meteocons/svg/flat/cloudy.svg'
import overcastDay from '@meteocons/svg/flat/overcast-day.svg'
import overcastNight from '@meteocons/svg/flat/overcast-night.svg'
import drizzleDay from '@meteocons/svg/flat/partly-cloudy-day-drizzle.svg'
import drizzleNight from '@meteocons/svg/flat/partly-cloudy-night-drizzle.svg'
import rainDay from '@meteocons/svg/flat/partly-cloudy-day-rain.svg'
import rainNight from '@meteocons/svg/flat/partly-cloudy-night-rain.svg'
import thunderstormsDay from '@meteocons/svg/flat/thunderstorms-day.svg'
import thunderstormsNight from '@meteocons/svg/flat/thunderstorms-night.svg'
import snowDay from '@meteocons/svg/flat/partly-cloudy-day-snow.svg'
import snowNight from '@meteocons/svg/flat/partly-cloudy-night-snow.svg'
import mist from '@meteocons/svg/flat/mist.svg'

const props = defineProps<{ condition: MeteoconName }>()

const icons: Partial<Record<MeteoconName, string>> = {
  'clear-day': clearDay,
  'clear-night': clearNight,
  'partly-cloudy-day': partlyCloudyDay,
  'partly-cloudy-night': partlyCloudyNight,
  'cloudy': cloudy,
  'overcast-day': overcastDay,
  'overcast-night': overcastNight,
  'partly-cloudy-day-drizzle': drizzleDay,
  'partly-cloudy-night-drizzle': drizzleNight,
  'partly-cloudy-day-rain': rainDay,
  'partly-cloudy-night-rain': rainNight,
  'thunderstorms-day': thunderstormsDay,
  'thunderstorms-night': thunderstormsNight,
  'partly-cloudy-day-snow': snowDay,
  'partly-cloudy-night-snow': snowNight,
  'mist': mist,
}

const iconSrc = computed(() => icons[props.condition] ?? cloudy)
</script>

<template>
  <img :src="iconSrc" alt="" />
</template>
