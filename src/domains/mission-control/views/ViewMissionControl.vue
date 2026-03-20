<script setup lang="ts">
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLaunchesStore } from '@/domains/mission-control/data/launches/lauches.store';
import GridLaunches from '@/domains/mission-control/ui/GridLaunches.vue';
import { useI18n } from 'vue-i18n';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { SearchIcon } from 'lucide-vue-next';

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

    <!-- TODO: during loading the user should see a skeleton loader of 16 card placeholders -->

    <GridLaunches v-if="launchesStore.hasData" :launches="launchesStore.launchesList" />

    <template v-else-if="launchesStore.isEmpty">
      <!-- TODO: If no lauches are in the results AND encountered an error, the user should see an informative message. It should also let him refetch the query -->

      <!-- TODO: If no lauches are in the results, the user should see an informative message. It should also let him refetch the query -->
    </template>
  </div>
</template>
