<script setup lang="ts">
import ForecastDay from './ForecastDay/ForecastDay.vue'
</script>

<template>
  <section class="panel">
    <h2>Прогноз на 5 днів</h2>
    <ul class="mt-5 grid gap-3 text-sm sm:text-base lg:mt-7 lg:gap-6">
      <ForecastDay day="Сьогодні" condition="partly-cloudy-day" :low="9" :high="14" start="30%" width="50%" />
      <ForecastDay day="Чт, 24" condition="partly-cloudy-day-rain" :low="8" :high="13" start="20%" width="50%" />
      <ForecastDay day="Пт, 25" condition="cloudy" :low="7" :high="12" start="10%" width="50%" />
      <ForecastDay day="Сб, 26" condition="clear-day" :low="6" :high="15" start="0%" width="90%" />
      <ForecastDay day="Нд, 27" condition="partly-cloudy-day" :low="8" :high="16" start="20%" width="80%" />
    </ul>
  </section>
</template>
