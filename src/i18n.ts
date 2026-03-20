import { createI18n } from 'vue-i18n';

const i18n = createI18n({
  locale: 'en',
  legacy: false,
  messages: {
    en: {
      headerTitle: 'Space Mission Commander',
      tabsLaunches: {
        all: 'All Launches',
        successful: 'Successful Launches',
        failed: 'Failed Launches',
        crew: 'With Crew',
        favorites: 'My Favorites',
      },
      searchInput: {
        placeholder: 'FalconSat',
      },
      launchesEmpty: {
        title: 'No Launches Found',
        description: 'Your filters might be too narrow. Try adjusting them to see more launches.',
        btnText: 'Reload Launches',
      },
      launchesError: {
        title: 'Error loading the Launches',
        description: 'Try reloading the Launches',
        btnText: 'Reload Launches',
      },
      cardLaunch: {
        popoverTriggerText: 'Click to see Launch Details',
        dialogTriggerText: 'Show Launch Images',
        dialogTitle: 'Images of Launch for {launch}',
        missionPatchAltText: 'Mission Patch for {launch}',
        crewMemberAltText: 'Image of {name}',
        missionImageAltText: 'Mission Image for {launch}',
        launchImageAltText: 'Launch Image for {launch}',
        toggleFavorite: 'Toggle Favorite',
      },
      general: {
        success: 'Success',
        failed: 'Failed',
        crew: 'Crew',
      },
    },
  },
});

export default i18n;
