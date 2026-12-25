<script setup lang="ts">
import HourItem from './HourItem/HourItem.vue'
</script>

<template>
  <section class="panel flex min-h-[200px] flex-col">
    <h2>Наступні <span class="hidden lg:inline">24 години</span><span class="lg:hidden">години</span></h2>
    <p class="grid flex-1 place-items-center text-muted">Графік</p>
    <ul class="flex justify-between xl:px-1">
      <HourItem class="flex" hour="15:00" condition="partly-cloudy-day" />
      <HourItem class="flex" hour="18:00" condition="cloudy" />
      <HourItem class="flex" hour="21:00" condition="partly-cloudy-night-rain" />
      <HourItem class="flex" hour="00:00" condition="partly-cloudy-night-rain" />
      <HourItem class="flex" hour="03:00" condition="cloudy" />
      <HourItem class="hidden lg:flex" hour="06:00" condition="cloudy" />
      <HourItem class="hidden lg:flex" hour="09:00" condition="partly-cloudy-day" />
      <HourItem class="hidden lg:flex" hour="12:00" condition="clear-day" />
    </ul>
  </section>
</template>
