import { pastLaunchesQuery } from '@/domains/mission-control/data/launches/launches.query';
import { useQuery } from '@pinia/colada';
import { defineStore } from 'pinia';
import { computed, reactive, ref, shallowRef, watch } from 'vue';
import type { QueryFilter } from '@/domains/mission-control/data/launches/launches.types.ts';
import { refDebounced } from '@vueuse/core';

const FAVORITES_STORAGE_KEY = 'mission-control-favorites';

// Load favorites from localStorage
function loadFavoritesFromStorage(): string[] {
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as string[];
    }
  } catch (error) {
    console.error('Failed to load favorites from localStorage:', error);
  }
  return [];
}

// Save favorites to localStorage
function saveFavoritesToStorage(favorites: string[]): void {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
}

export const useLaunchesStore = defineStore('launches', () => {
  // /!\ Important! This helps us track when the data was last updated
  const lastFetched = ref(Date.now());
  const favorites = ref<string[]>(loadFavoritesFromStorage());
  const selectedFilter = ref<QueryFilter>('all');
  const searchString = shallowRef('');
  const searchDebounced = refDebounced(searchString, 250);
  const queryFilteredLaunches = computed(() => {
    if (selectedFilter.value === 'successful') {
      return {
        success: true,
      };
    }

    if (selectedFilter.value === 'failed') {
      return {
        success: false,
      };
    }

    if (selectedFilter.value === 'crew') {
      return {
        crew: {
          $ne: [],
        },
      };
    }

    if (selectedFilter.value === 'favorites') {
      const favIds = favorites.value;
      // If no favorites, return query that matches nothing
      if (favIds.length === 0) {
        return {
          id: 'no-favorites-selected',
        };
      }
      return {
        id: { $in: favIds },
      };
    }

    // For 'all' - return empty query to get all launches
    return {};
  });
  
  const { data, isLoading, error, refetch } = useQuery(pastLaunchesQuery, () => ({
    queryFilter: queryFilteredLaunches.value,
    filter: selectedFilter.value,
    favoriteIds: selectedFilter.value === 'favorites' ? favorites.value : undefined,
  }));

  const launchesList = computed(() => {
    let filteredData = data.value ?? [];
    
    // Client-side filtering for favorites (fallback if API query doesn't work)
    if (selectedFilter.value === 'favorites') {
      filteredData = filteredData.filter((launch) => favorites.value.includes(launch.id));
    }
    
    // Search filter
    if (searchDebounced.value.length > 0) {
      return filteredData.filter((launch) => 
        launch.name.toLowerCase().includes(searchDebounced.value.toLowerCase())
      );
    }

    return filteredData;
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
    favorites,
    addFavorite(launchId: string) {
      if (!favorites.value.includes(launchId)) {
        favorites.value = [...favorites.value, launchId];
        saveFavoritesToStorage(favorites.value);
      }
    },
    removeFavorite(launchId: string) {
      favorites.value = favorites.value.filter((id) => id !== launchId);
      saveFavoritesToStorage(favorites.value);
    },
    isFavorite(launchId: string) {
      return favorites.value.includes(launchId);
    },
  };
});