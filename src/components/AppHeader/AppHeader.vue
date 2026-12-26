<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSearchStore } from '../../stores/search';

const searchStore = useSearchStore();

const query = ref<string>('');

const startSearch = () => {
    searchStore.setQuery(query.value.trim())
}

const activeUnitsStyle = "w-14 rounded-full bg-ink py-1.5 text-white";
</script>

<template>
    <header class="mb-5 flex items-center justify-between lg:mb-8">
        <h1 class="hidden text-[26px] font-bold lg:block">Погода</h1>
        <div class="flex gap-2 h-12 w-full rounded-full bg-white p-1 lg:max-w-[560px]">
            <input type="search" v-model="query" aria-label="Пошук міста" placeholder="Пошук міста..."
                class="min-w-0 flex-1 rounded-full px-5 placeholder:text-muted" />
            <button 
            type="button" @click="startSearch()"
            class="hidden rounded-full bg-ink px-6 text-sm font-bold text-white lg:block">
                Знайти
            </button>
        </div>
        <div role="group" aria-label="Одиниці температури"
            class="hidden rounded-full bg-white p-1 text-sm font-bold lg:flex">
            <button 
                type="button" aria-pressed="true" 
                :class="searchStore.units === 'metric' ? activeUnitsStyle : 'w-14 text-muted'"
                @click="searchStore.setUnits('metric')"
            >
                °C
            </button>
            <button
                type="button" aria-pressed="false"
                :class="searchStore.units === 'imperial' ? activeUnitsStyle : 'w-14 text-muted'"
                @click="searchStore.setUnits('imperial')"
            >
                °F
            </button>
        </div>
    </header>
</template>
