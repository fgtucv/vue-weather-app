<script setup lang="ts">
import Container from './components/Container/Container.vue'
import AppHeader from './components/AppHeader/AppHeader.vue'
import CurrentWeather from './components/CurrentWeather/CurrentWeather.vue'
import Details from './components/Details/Details.vue'
import HourlyChart from './components/HourlyChart/HourlyChart.vue'
import Forecast from './components/Forecast/Forecast.vue'
</script>

<template>
  <Container>
    <AppHeader />
    <main class="grid gap-5 lg:grid-cols-[1.93fr_1fr] lg:gap-6">
      <CurrentWeather />
      <Details />
      <HourlyChart />
      <Forecast />
    </main>
    <footer class="mt-5 hidden text-sm text-muted lg:block">Дані: OpenWeather</footer>
  </Container>
</template>
