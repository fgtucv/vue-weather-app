<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ label: string; error: string | null }>()
defineEmits<{ retry: [] }>()

const message = computed(() => {
  if (props.error?.includes('404')) return 'Місто не знайдено. Перевірте назву в пошуку.'
  if (props.error === 'Network Error') return 'Перевірте підключення до інтернету.'
  if (props.error?.includes('timeout')) return 'Сервіс погоди не відповів вчасно.'
  return 'Не вдалося отримати дані. Спробуйте ще раз за хвилину.'
})
</script>

<template>
  <section class="panel flex min-h-48 flex-col items-center justify-center gap-4 text-center">
    <div role="alert">
      <h2>{{ label }}</h2>
      <p class="mt-1 text-sm text-muted">{{ message }}</p>
    </div>
    <button type="button" class="cursor-pointer rounded-full bg-ocean px-5 py-2 text-sm font-bold text-white hover:bg-ink" @click="$emit('retry')">
      Спробувати ще раз
    </button>
  </section>
</template>
