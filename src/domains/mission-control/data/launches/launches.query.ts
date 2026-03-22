import { fetchPastLaunches } from '@/domains/mission-control/data/launches/launches.api';
import { defineQueryOptions } from '@pinia/colada';
import type { QueryFilter } from '@/domains/mission-control/data/launches/launches.types.ts';

export const QUERY_KEYS_LAUNCHES = {
  pastLaunches: (filter: string, favoriteIds?: string[]) => 
    favoriteIds ? ['pastLaunches', filter, ...favoriteIds] as const : ['pastLaunches', filter] as const,
};

export const pastLaunchesQuery = defineQueryOptions(
  ({ queryFilter, filter, favoriteIds }: { queryFilter: object; filter: QueryFilter; favoriteIds?: string[] }) => ({
    key: QUERY_KEYS_LAUNCHES.pastLaunches(filter, favoriteIds),
    query: async () => await fetchPastLaunches(queryFilter),
    staleTime: filter === 'favorites' ? 0 : 5000,
  })
);
