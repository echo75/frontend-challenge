<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <header class="h-14 bg-card text-white border-b border-gray-750 content-center sticky top-0 z-1">
    <div class="text-center text-xl font-semibold">{{ t('headerTitle') }}</div>
  </header>

  <main>
    <RouterView />
  </main>
</template>
