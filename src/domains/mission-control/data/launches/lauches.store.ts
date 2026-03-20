import { pastLaunchesQuery } from '@/domains/mission-control/data/launches/launches.query';
import { useQuery } from '@pinia/colada';
import { defineStore } from 'pinia';
import { computed, reactive, ref, shallowRef, watch } from 'vue';
import type { QueryFilter } from '@/domains/mission-control/data/launches/launches.types.ts';
import { refDebounced } from '@vueuse/core';

export const useLaunchesStore = defineStore('launches', () => {
  // /!\ Important! This helps us track when the data was last updated
  const lastFetched = ref(Date.now());
  const favorites = reactive<Set<string>>(new Set());
  const selectedFilter = ref<QueryFilter>('all');
  const searchString = shallowRef('');
  const searchDebounced = refDebounced(searchString, 250);
  const queryFilteredLaunches = computed(() => {
    if (selectedFilter.value === 'successful') {
      return {
        success: {
          $eq: true,
          $ne: null,
        },
      };
    }

    if (selectedFilter.value === 'failed') {
      return {
        success: {
          $eq: false,
          $ne: null,
        },
      };
    }

    if (selectedFilter.value === 'crew') {
      return {
        success: {
          $ne: null,
        },
        crew: {
          $exists: true,
          $ne: [],
        },
      };
    }

    if (selectedFilter.value === 'favorites') {
      return {
        id: { $in: [...favorites.values()] },
        success: {
          $ne: null,
        },
      };
    }

    return {
      success: {
        $ne: null,
      },
    };
  });
  const { data, isLoading, error, refetch } = useQuery(pastLaunchesQuery, () => ({
    queryFilter: queryFilteredLaunches.value,
    filter: selectedFilter.value,
    lastFetched: lastFetched.value,
  }));

  const launchesList = computed(() => {
    if (searchDebounced.value.length > 0) {
      return (
        data.value?.filter((launch) => launch.name.toLowerCase().includes(searchDebounced.value.toLowerCase())) ?? []
      );
    }

    return data.value ?? [];
  });
  const isEmpty = computed(() => launchesList.value.length === 0);

  // When we get new data, I want to update the sync timestamp in the UI.
  watch(data, (newData) => {
    if (newData) {
      lastFetched.value = Date.now();
    }
  });

  return {
    isLoading,
    launchesList,
    hasError: error,
    isEmpty,
    hasData: computed(() => !isEmpty.value && !error.value),
    refetch,
    selectedFilter,
    searchString,
    addFavorite(launchId: string) {
      favorites.add(launchId);
    },
    removeFavorite(launchId: string) {
      favorites.delete(launchId);
    },
    isFavorite(launchId: string) {
      return favorites.has(launchId);
    },
  };
});
