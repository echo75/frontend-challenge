import type { LaunchQueryResponse, ListLaunch } from '@/domains/mission-control/data/launches/launches.types';

// The public SpaceX API is offline. Dev and preview server override this URL, see server/spacex-api.ts.
const QUERY_URL = import.meta.env.VITE_LAUNCHES_URL ?? 'https://api.spacexdata.com/v5/launches/query';

export async function fetchPastLaunches(query: object): Promise<ListLaunch[]> {
  const res = await fetch(QUERY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query,
      options: {
        populate: [
          {
            path: 'crew',
            populate: {
              path: 'crew',
              select: {
                name: 1,
                agency: 1,
                image: 1,
                wikipedia: 1,
              },
            },
          },
          {
            path: 'rocket',
            select: {
              name: 1,
            },
          },
        ],
          sort: {
          date_utc: 'asc'
          },
        pagination: false,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`SpaceX API request failed: ${res.status} ${res.statusText}`);
  }

  const data = (await res.json()) as LaunchQueryResponse;

  return data.docs.map((launch) => {
    const listLaunch: ListLaunch = {
      id: launch.id,
      name: launch.name,
      dateUtc: launch.date_utc,
      success: launch.success,
      details: launch.details,
      crew: launch.crew,
      patch: launch.links?.patch?.small ?? null,
      image: launch.links?.flickr?.original?.[0] ?? null,
      rocketName: launch.rocket?.name ?? null,
    };

    return listLaunch;
  });
}
