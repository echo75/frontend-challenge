import { fetchPastLaunches } from '@/domains/mission-control/data/launches/launches.api';
import { defineQueryOptions } from '@pinia/colada';
import type { QueryFilter } from '@/domains/mission-control/data/launches/launches.types.ts';

export const QUERY_KEYS_LAUNCHES = {
  pastLaunches: (filter: string, lastFetched: number) => ['pastLaunches', filter, lastFetched] as const,
};

export const pastLaunchesQuery = defineQueryOptions(
  ({ queryFilter, filter, lastFetched }: { queryFilter: object; filter: QueryFilter; lastFetched: number }) => ({
    // I use `lastFetched` for efficient cache invalidation
    key: QUERY_KEYS_LAUNCHES.pastLaunches(filter, lastFetched),
    query: async () => await fetchPastLaunches(queryFilter),
    staleTime: filter === 'favorites' ? 0 : 5000,
  })
);
