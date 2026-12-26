<script setup lang="ts">
import LoadingPanel from '../LoadingPanel.vue'
import ErrorPanel from '../ErrorPanel.vue'
import { useSearchStore } from '../../stores/search'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useForecastStore } from '../../stores/forecast'
import { getDailyForecast } from '../../utils/getDailyForecast'
import ForecastDay from './ForecastDay/ForecastDay.vue'

const forecastStore = useForecastStore()
const { data, status, error } = storeToRefs(forecastStore)
const days = computed(() => data.value ? getDailyForecast(data.value) : [])
const search = useSearchStore()
</script>

<template>
  <LoadingPanel v-if="status === 'loading' || status === 'idle'" label="Прогноз на 5 днів" />
  <ErrorPanel v-else-if="status === 'failed'" label="Прогноз на 5 днів" :error="error"
    @retry="forecastStore.loadData(search.query, search.units)" />
  <section v-else-if="data" class="panel">
    <h2>Прогноз на 5 днів</h2>
    <ul class="mt-5 grid gap-3 text-sm sm:text-base lg:mt-7 lg:gap-6">
      <ForecastDay v-for="day in days" :key="day.day" v-bind="day" />
    </ul>
  </section>
</template>
