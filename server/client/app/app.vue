<template>
  <div style="font-family: Arial; padding: 20px;">
    <h1>Карьерный навигатор</h1>
    <p>Статус сервера: {{ healthStatus }}</p>
    <hr />
    <h2>Вакансии</h2>
    <ul v-if="vacancies.length">
      <li v-for="vac in vacancies" :key="vac.id">
        <b>{{ vac.title }}</b> — {{ vac.company }}
      </li>
    </ul>
    <p v-else>Пока нет вакансий</p>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()

// Запрос к /api/health
const { data: health } = await useFetch(config.public.apiBase + '/api/health')
const healthStatus = computed(() => health.value?.message || 'недоступен')

// Запрос к /api/vacancies
const { data: vacanciesData } = await useFetch(config.public.apiBase + '/api/vacancies')
const vacancies = computed(() => vacanciesData.value || [])
</script>