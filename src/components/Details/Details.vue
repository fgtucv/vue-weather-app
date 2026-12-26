<script setup lang="ts">
import LoadingPanel from '../LoadingPanel.vue'
import ErrorPanel from '../ErrorPanel.vue'
import { useSearchStore } from '../../stores/search'
import { storeToRefs } from 'pinia';
import { useWeatherStore } from '../../stores/weather';
import { computed } from 'vue';

const weatherStore = useWeatherStore();
const { data, status, error } = storeToRefs(weatherStore);

const DIRECTIONS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;

const getQuater = (deg: number): string => {
  const index = Math.round((((deg % 360) + 360) % 360) / 45) % 8;

  return DIRECTIONS[index]
}

const sunsetDate = computed(() => {
  const ts = data?.value?.sys.sunset;
  return ts ? new Date(ts * 1000) : null
});

const sunriseDate = computed(() => {
  const ts = data?.value?.sys.sunrise;
  return ts ? new Date(ts * 1000) : null
})
const search = useSearchStore()
</script>

<template>
  <LoadingPanel v-if="status === 'loading' || status === 'idle'" label="Показники погоди" class="order-last lg:order-none" />
  <ErrorPanel v-else-if="status === 'failed'" label="Показники погоди" :error="error" class="order-last lg:order-none"
    @retry="weatherStore.loadWeather(search.query, search.units)" />
  <section v-else-if="status === 'succeeced' && data" aria-label="Показники погоди"
    class="panel order-last flex flex-col justify-between lg:order-none lg:pb-5">
    <dl class="grid grid-cols-2 gap-x-4 gap-y-4">
      <div>
        <dt>Humidity</dt>
        <dd>{{ data?.main.humidity }} %</dd>
      </div>
      <div>
        <dt>Wind</dt>
        <dd>
          {{ data?.wind.speed }} m/s,
          {{ getQuater(data?.wind.deg || 0) }}
        </dd>
      </div>
      <div>
        <dt>Pressure</dt>
        <dd>{{ data?.main.pressure }} hPa</dd>
      </div>
      <div>
        <dt>Visibility</dt>
        <dd>{{ Math.round(data.visibility / 1000) }} km</dd>
      </div>
      <div class="hidden lg:block">
        <dt>Sunset</dt>
        <dd>
          <time>
            {{ sunsetDate?.getHours() }}:{{ sunsetDate?.getMinutes() }}
          </time>
        </dd>
      </div>
      <div class="hidden lg:block">
        <dt>Sunrise</dt>
        <dd>
          <time>
            {{ sunriseDate?.getHours() }}:{{ sunriseDate?.getMinutes() }}
          </time>
        </dd>
      </div>
    </dl>
    <p class="mt-6 hidden rounded-2xl bg-[#def6e9] px-5 py-4 font-bold text-[#007444] lg:-mx-3 lg:block">
      Якість повітря: {{ false ? 'добра' : 'не вдалось визначити' }}
    </p>
  </section>
</template>

<style scoped>
dt {
  color: var(--color-muted);
  font-size: 14px;
}

dd {
  font-size: clamp(16px, 1.53vw, 22px);
  font-weight: 700;
}
</style>
