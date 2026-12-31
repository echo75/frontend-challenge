// Node resolves this import at runtime on Vercel, so it needs the .js extension.
import { queryLaunches } from '../server/spacex-api.js';

// Vercel Function. vercel.json routes /v5/launches/query here.
export async function POST(request: Request) {
  try {
    return new Response(queryLaunches(await request.text()), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(String(error), { status: 400 });
  }
}
