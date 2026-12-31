import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import crew from './data/crew.json' with { type: 'json' };
import launches from './data/launches.json' with { type: 'json' };
import rockets from './data/rockets.json' with { type: 'json' };

// Stand-in for the offline SpaceX API: POST /v5/launches/query
// Runs in the Vite dev and preview servers, and on Vercel through api/launches.ts.
const PATH = '/v5/launches/query';

const crewById = new Map(crew.map((member) => [member.id, member]));
const rocketById = new Map(rockets.map((rocket) => [rocket.id, rocket]));

// The mission patches were hosted on imgbox, which now only serves a "Thumbnail Temporarily
// Unavailable" graphic. Use a photo of the launch instead, or of the rocket if there is none.
function withWorkingPatch(launch: (typeof launches)[number]) {
  const photo =
    launch.links.flickr.original[0] ?? rocketById.get(launch.rocket)?.flickr_images[0] ?? null;

  return { ...launch.links, patch: { small: photo, large: photo } };
}

// The app always wants crew and rocket populated, oldest launch first.
const docs = launches
  .map((launch) => ({
    ...launch,
    links: withWorkingPatch(launch),
    crew: launch.crew.map((entry) => ({ ...entry, crew: crewById.get(entry.crew) })),
    rocket: rocketById.get(launch.rocket),
  }))
  .sort((a, b) => a.date_utc.localeCompare(b.date_utc));

type Query = {
  success?: boolean;
  crew?: { $ne: [] };
  id?: string | { $in: string[] };
};

// Supports only the filters the app sends.
function filterDocs({ success, crew, id, ...unknown }: Query) {
  if (Object.keys(unknown).length > 0) {
    throw new Error(`Unsupported query: ${Object.keys(unknown).join(', ')}`);
  }

  return docs.filter(
    (launch) =>
      (success === undefined || launch.success === success) &&
      (crew === undefined || launch.crew.length > 0) &&
      (id === undefined || (typeof id === 'string' ? launch.id === id : id.$in.includes(launch.id)))
  );
}

// Takes the JSON request body and returns the JSON response body. Throws on invalid input.
export function queryLaunches(body: string) {
  const { query = {} } = JSON.parse(body) as { query?: Query };

  return JSON.stringify({ docs: filterDocs(query) });
}

async function handle(req: IncomingMessage, res: ServerResponse, next: () => void) {
  if (req.method !== 'POST' || req.url !== PATH) return next();

  try {
    let body = '';
    for await (const chunk of req) body += chunk;
    const result = queryLaunches(body);

    res.setHeader('Content-Type', 'application/json');
    res.end(result);
  } catch (error) {
    res.statusCode = 400;
    res.end(String(error));
  }
}

export function spacexApi(): Plugin {
  return {
    name: 'spacex-api',
    // Point the app at the local endpoint. The tests use their own config and keep mocking the original URL.
    config: () => ({ define: { 'import.meta.env.VITE_LAUNCHES_URL': JSON.stringify(PATH) } }),
    configureServer: (server) => void server.middlewares.use(handle),
    configurePreviewServer: (server) => void server.middlewares.use(handle),
  };
}
