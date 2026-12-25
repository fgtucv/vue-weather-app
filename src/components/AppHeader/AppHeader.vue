<script setup lang="ts">
import { computed } from 'vue';
import { useSearchStore } from '../../stores/search';

const searchStore = useSearchStore();

const searchModel = computed({
    get: () => searchStore.query,
    set: (value: string) => searchStore.setQuery(value),
})
</script>

<template>
    <header class="mb-5 flex items-center justify-between lg:mb-8">
        <h1 class="hidden text-[26px] font-bold lg:block">Погода</h1>
        <div class="flex gap-2 h-12 w-full rounded-full bg-white p-1 lg:max-w-[560px]">
            <input type="search" v-model="searchModel" aria-label="Пошук міста" placeholder="Пошук міста..."
                class="min-w-0 flex-1 rounded-full px-5 placeholder:text-muted" />
            <button type="button" class="hidden rounded-full bg-ink px-6 text-sm font-bold text-white lg:block">
                Знайти
            </button>
        </div>
        <div role="group" aria-label="Одиниці температури"
            class="hidden rounded-full bg-white p-1 text-sm font-bold lg:flex">
            <button type="button" aria-pressed="true" class="w-14 rounded-full bg-ink py-1.5 text-white">°C</button>
            <button type="button" aria-pressed="false" class="w-14 text-muted">°F</button>
        </div>
    </header>
</template>
