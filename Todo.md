# Steps to a funtioning Spacex project

### Bascis

1. Add/complete .gitignore file

### Install dependencies and run the development server

1. Install dependencies with `pnpm install`
2. Install Playwright with `pnpm add -D playwright`
3. Install Playwright dependencies with `npx playwright install --with-deps`
4. Run the development server with `pnpm run dev`

### These both files are missing in the project, but they still have tests

1. EmptyLaunches.vue
2. ErrorLaunches.vue

### Fix API request to the SpaceX API

### Edit launches.api.ts to bring it to function and setting up a small test with src/test-api.ts

1. launches.api.ts
2. launches.types.ts
3. test-api.ts

### Add empty and error states to the Launches.vue component

1. Edit ViewMissionControl.vue
