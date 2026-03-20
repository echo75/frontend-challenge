<script setup lang="ts">
import type { ListLaunch } from '@/domains/mission-control/data/launches/launches.types';
import CardLaunch from '@/domains/mission-control/ui/CardLaunch.vue';

defineProps<{ launches: ListLaunch[] }>();
</script>

<template>
  <section class="grid @sm:grid-cols-2 @4xl:grid-cols-3 @7xl:grid-cols-4 gap-4">
    <CardLaunch v-for="(launch, index) in launches" :key="index" :launch="launch" :fav-id="String(index)" />
  </section>
</template>
