<script setup lang="ts">
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLaunchesStore } from '@/domains/mission-control/data/launches/lauches.store';
import GridLaunches from '@/domains/mission-control/ui/GridLaunches.vue';
import { Skeleton } from '@/components/ui/skeleton';
import { useI18n } from 'vue-i18n';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { SearchIcon } from 'lucide-vue-next';
import EmptyLaunches from '@/domains/mission-control/ui/EmptyLaunches.vue';
import ErrorLaunches from '@/domains/mission-control/ui/ErrorLaunches.vue';

const launchesStore = useLaunchesStore();
const { t } = useI18n();
</script>

<template>
  <div class="max-w-[90%] 2xl:max-w-[70%] mx-auto @container">
    <section class="py-4">
      <Tabs v-model="launchesStore.selectedFilter" default-value="all">
        <TabsList class="mx-auto">
          <TabsTrigger value="all">{{ t('tabsLaunches.all') }}</TabsTrigger>
          <TabsTrigger value="successful">{{ t('tabsLaunches.successful') }}</TabsTrigger>
          <TabsTrigger value="failed">{{ t('tabsLaunches.failed') }}</TabsTrigger>
          <TabsTrigger value="crew">{{ t('tabsLaunches.crew') }}</TabsTrigger>
          <TabsTrigger value="favorites">{{ t('tabsLaunches.favorites') }}</TabsTrigger>
        </TabsList>
      </Tabs>

      <InputGroup class="max-w-100 mx-auto mt-4">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput v-model="launchesStore.searchString" :placeholder="t('searchInput.placeholder')" />
      </InputGroup>
    </section>

    <!-- Loading State with 16 skeleton card placeholders -->
    <section v-if="launchesStore.isLoading" class="grid @sm:grid-cols-2 @4xl:grid-cols-3 @7xl:grid-cols-4 gap-4">
      <Skeleton v-for="i in 16" :key="i" class="h-125 rounded-lg" />
    </section>

    <!-- Data Display -->
    <GridLaunches v-else-if="launchesStore.hasData" :launches="launchesStore.launchesList" />

    <!-- Error State -->
    <ErrorLaunches v-else-if="launchesStore.hasError" @reload="launchesStore.refetch" />

    <!-- Empty State -->
    <EmptyLaunches v-else @reload="launchesStore.refetch" />
  </div>
</template>
