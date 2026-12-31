# SpaceX data snapshot

`api.spacexdata.com` is offline, so the app serves this static copy of its data.

- Source: https://github.com/nisrulz/android-spacex-app, directory `api-server/server/data`
- Commit: `e75b8102257b4cc1297d61d2948aac90ef2a247c` (snapshot taken from the Wayback Machine)
- License of the source repository: Apache-2.0
- Newest launch date in the data: December 2022

The data files are unchanged. The mission patch links in them point to imgbox, which no longer
serves the images, so `server/spacex-api.ts` replaces them with launch or rocket photos.
