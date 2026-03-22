import { fetchPastLaunches } from '@/domains/mission-control/data/launches/launches.api';
import { defineQueryOptions } from '@pinia/colada';
import type { QueryFilter } from '@/domains/mission-control/data/launches/launches.types.ts';

export const QUERY_KEYS_LAUNCHES = {
  pastLaunches: (filter: string) => ['pastLaunches', filter] as const,
};

export const pastLaunchesQuery = defineQueryOptions(
  ({ queryFilter, filter }: { queryFilter: object; filter: QueryFilter }) => ({
    key: QUERY_KEYS_LAUNCHES.pastLaunches(filter),
    query: async () => await fetchPastLaunches(queryFilter),
    staleTime: filter === 'favorites' ? 0 : 5000,
  })
);
