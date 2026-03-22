import { fetchPastLaunches } from './domains/mission-control/data/launches/launches.api.ts';

/**
 * Test curl command for launches.api.ts
 * 
 * Run this in your terminal:
 * 
 * curl -X POST https://api.spacexdata.com/v5/launches/query \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "query": {},
 *     "options": {
 *       "populate": [
 *         {
 *           "path": "crew",
 *           "populate": {
 *             "path": "crew",
 *             "select": {
 *               "name": 1,
 *               "agency": 1,
 *               "image": 1,
 *               "wikipedia": 1
 *             }
 *           }
 *         },
 *         {
 *           "path": "rocket",
 *           "select": {
 *             "name": 1
 *           }
 *         }
 *       ],
 *       "pagination": false
 *     }
 *   }'
 * 
 */

//   curl -X POST https://api.spacexdata.com/v5/launches/query \
//     -H "Content-Type: application/json" \
//     -d '{"query":{},"options":{"pagination":false}}'

async function test() {
  const data = await fetchPastLaunches({});
  console.log(data);
}

test();

// run node src/test-api.ts to test the API integration