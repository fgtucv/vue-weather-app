<script setup lang="ts">
import LoadingPanel from '../LoadingPanel.vue'
import ErrorPanel from '../ErrorPanel.vue'
import { useSearchStore } from '../../stores/search'
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS, Title,
  Tooltip, Legend, LineElement,
  PointElement, CategoryScale, LinearScale
} from 'chart.js'
import type { ChartData, ChartOptions } from 'chart.js';
import { useForecastStore } from '../../stores/forecast.ts';
import { tempLabelsPlugin } from '../../assets/plugins/tempLabelsPlugin.ts';
import CustomeLabels from './components/CustomeLabels.vue';

ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale)

const forecastStore = useForecastStore();

const { data, status, error } = storeToRefs(forecastStore);


const formetedDataToChart = (): ChartData<'line'> => {
  // const labels: string[] | undefined = data.value?.list?.slice(0, 8)
  //   .map((item) => new Date(item.dt * 1000).getHours() + ':00') ?? undefined;

  const temps: number[] = data.value?.list?.slice(0, 8)
    .map((item) => Math.round(item.main.temp)) ?? [];
    
  return {
      labels: [1, 2, 3, 4, 5, 6, 7, 8],
      datasets: [{
        data: temps,
        borderColor: '#F2B134',
        borderWidth: 4,
        pointBorderColor: '#F2B134',
        pointBackgroundColor: '#FFFFFF',
        pointBorderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 4,
        pointHoverBorderWidth: 3,
        pointHoverBackgroundColor: '#FFFFFF',
    }]
  }
}

const chartData = computed(() => formetedDataToChart())
const chartOpinions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  layout: {
    padding: { top: 32, bottom: 8, left: 20, right: 20 }
  },
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false }
  },
  scales: {
    x: { display: false },
    y: {
      display: false,
      grace: '20%'
    }
  }
}
const search = useSearchStore()
</script>

<template>
  <LoadingPanel v-if="status === 'loading' || status === 'idle'" label="Погодинний прогноз" />
  <ErrorPanel v-else-if="status === 'failed'" label="Погодинний прогноз" :error="error"
    @retry="forecastStore.loadData(search.query, search.units)" />
  <section v-else-if="status === 'succeeced' && data" class="panel flex min-w-0 flex-col">
    <h2>Forecast for next
      <span class="hidden lg:inline">
        24 hours
      </span>
    </h2>
    <div class="relative mt-3 h-28 sm:h-36 lg:h-0 lg:grow">
      <Line v-if="data" 
        id="forecast-chart" 
        :plugins="[tempLabelsPlugin]" 
        :options="chartOpinions" 
        :data="chartData" 
      />
    </div>
    <CustomeLabels :data="data" />
  </section>
</template>
