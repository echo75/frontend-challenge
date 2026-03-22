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

### With help from copilot and the documentation, make the display of the launches work

1. CardLaunch.vue (design and structure of card)
2. ViewMissionControl.vue (fetching data and displaying skeleton (preview), error and empty states)
3. launches.store.ts (fetching data and handling states in the store with Pinia, filtering and sorting)
4. launches.query.ts (fetching data with React Query, handling states and caching)

### Edit the textsize of card description

1. edit CardDescription.vue to make the text smaller and more readable

### Make My Favorite Launches work

1. edit launches.store.ts to add functionality for adding and removing favorite launches, and to persist the favorites in local storage
2. edit launches.query.ts to add functionality for fetching favorite launches from local storage and updating them

### Make the stars look great (Buttons and icons with Tailwind)

1. edit CardLaunch.vue to add a star icon that can be clicked to add/remove the launch from favorites, and to style it with Tailwind CSS

## Summary of the features that do work in the Spacex project:

1. All Launches does work
2. Sucessfull launches does work
3. Failed launches does work
4. With crew launches does work
5. Favorite launches does work
6. Serach launches does work
7. Empty state does work
8. Error state does work
9. The stars look great and are functional
10. The text size of the card description is smaller and more readable
11. clickable icons to read more about the launch and to add/remove from favorites
12. Photos of the launches can be seen in the card and in the details page
