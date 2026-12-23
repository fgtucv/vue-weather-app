<template>
  <section aria-label="Показники погоди" class="panel order-last flex flex-col justify-between lg:order-none lg:pb-5">
    <dl class="grid grid-cols-2 gap-x-4 gap-y-4">
      <div><dt>Вологість</dt><dd>72 %</dd></div>
      <div><dt>Вітер</dt><dd>4 м/с, ПнЗх</dd></div>
      <div><dt>Тиск</dt><dd>1018 гПа</dd></div>
      <div><dt>Видимість</dt><dd>10 км</dd></div>
      <div class="hidden lg:block"><dt>Схід сонця</dt><dd><time>08:42</time></dd></div>
      <div class="hidden lg:block"><dt>Захід сонця</dt><dd><time>17:41</time></dd></div>
    </dl>
    <p class="mt-6 hidden rounded-2xl bg-[#def6e9] px-5 py-4 font-bold text-[#007444] lg:-mx-3 lg:block">
      Якість повітря: добра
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
