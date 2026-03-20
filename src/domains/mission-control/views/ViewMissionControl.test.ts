import { describe, expect, vi } from 'vitest';
import { render } from 'vitest-browser-vue';
import ViewMissionControl from '@/domains/mission-control/views/ViewMissionControl.vue';
import { createTestingPinia } from '@pinia/testing';
import { PiniaColada } from '@pinia/colada';
import { test } from '../../../../tests/test-with-requests.ts';
import { delay, http, HttpResponse } from 'msw';
import { page } from 'vitest/browser';
import { h } from 'vue';

const demoDocs = [
  {
    fairings: null,
    links: {
      patch: {
        small: 'https://images2.imgbox.com/ee/85/dtsbOs0E_o.png',
        large: 'https://images2.imgbox.com/9c/f7/BNIV5kBE_o.png',
      },
      reddit: {
        campaign: 'https://www.reddit.com/r/spacex/comments/6mrga2/crs12_launch_campaign_thread/',
        launch: 'https://www.reddit.com/r/spacex/comments/6tfcio/welcome_to_the_rspacex_crs12_official_launch/',
        media: 'https://www.reddit.com/r/spacex/comments/6th2nf/rspacex_crs12_media_thread_videos_images_gifs/',
        recovery: null,
      },
      flickr: {
        small: [],
        original: [
          'https://farm5.staticflickr.com/4352/36438808381_733603843d_o.jpg',
          'https://farm5.staticflickr.com/4434/35760634184_f75457493b_o.jpg',
          'https://farm5.staticflickr.com/4418/35741466074_327e9d0a80_o.jpg',
          'https://farm5.staticflickr.com/4414/35741465934_db82541cf3_o.jpg',
          'https://farm5.staticflickr.com/4384/35741465854_e264864537_o.jpg',
          'https://farm5.staticflickr.com/4333/35741465714_d0a8800533_o.jpg',
          'https://farm5.staticflickr.com/4397/35741465464_1d49cc1cae_o.jpg',
          'https://farm5.staticflickr.com/4354/35762350653_d94b2b5b07_o.jpg',
          'https://farm5.staticflickr.com/4353/36571921725_2a0be4ec58_o.jpg',
        ],
      },
      presskit: 'http://www.spacex.com/sites/spacex/files/crs12presskit.pdf',
      webcast: 'https://www.youtube.com/watch?v=vLxWsYx8dbo',
      youtube_id: 'vLxWsYx8dbo',
      article:
        'https://spaceflightnow.com/2017/08/17/photos-falcon-9-rocket-soars-into-space-lands-back-at-cape-canaveral/',
      wikipedia: 'https://en.wikipedia.org/wiki/SpaceX_CRS-12',
    },
    static_fire_date_utc: '2017-08-10T13:10:00.000Z',
    static_fire_date_unix: 1502370600,
    net: false,
    window: 0,
    rocket: {
      name: 'Falcon 9',
      id: '5e9d0d95eda69973a809d1ec',
    },
    success: true,
    failures: [],
    details:
      'Dragon is expected to carry 2,349 kg (5,179 lb) of pressurized mass and 961 kg (2,119 lb) unpressurized. The external payload manifested for this flight is the CREAM cosmic-ray detector. First flight of the Falcon 9 Block 4 upgrade. Last flight of a newly-built Dragon capsule; further missions will use refurbished spacecraft.',
    crew: [],
    ships: ['5ea6ed30080df4000697c912'],
    capsules: ['5e9e2c5cf3591869b63b2670'],
    payloads: ['5eb0e4c4b6c3bb0006eeb212'],
    launchpad: '5e9e4502f509094188566f88',
    flight_number: 45,
    name: 'CRS-12',
    date_utc: '2017-08-14T16:31:00.000Z',
    date_unix: 1502728260,
    date_local: '2017-08-14T12:31:00-04:00',
    date_precision: 'hour',
    upcoming: false,
    cores: [
      {
        core: '5e9e28a4f3591884ee3b264d',
        flight: 1,
        gridfins: true,
        legs: true,
        reused: false,
        landing_attempt: true,
        landing_success: true,
        landing_type: 'RTLS',
        landpad: '5e9e3032383ecb267a34e7c7',
      },
    ],
    auto_update: true,
    tbd: false,
    launch_library_id: null,
    id: '5eb87d07ffd86e000604b356',
  },
];

function renderComponent(darkMode = false) {
  if (darkMode) {
    const withDarkMode = {
      render: () => h('div', { class: 'dark bg-background h-screen' }, h(ViewMissionControl)),
    };

    return render(withDarkMode, {
      global: {
        plugins: [
          createTestingPinia({
            stubActions: false,
            createSpy: vi.fn,
          }),
          PiniaColada,
        ],
      },
    });
  }

  return render(ViewMissionControl, {
    global: {
      plugins: [
        createTestingPinia({
          stubActions: false,
          createSpy: vi.fn,
        }),
        PiniaColada,
      ],
    },
  });
}

describe('ViewMissionControl', () => {
  test('renders 4 tabs for filtering the launches', async () => {
    const { getByRole } = renderComponent();

    await expect.element(getByRole('tab', { name: 'All Launches' })).toBeVisible();
    await expect.element(getByRole('tab', { name: 'Successful Launches' })).toBeVisible();
    await expect.element(getByRole('tab', { name: 'Failed Launches' })).toBeVisible();
    await expect.element(getByRole('tab', { name: 'My Favorites' })).toBeVisible();
  });

  test('different tabs can be selected', async () => {
    await page.viewport(1280, 720);

    const { getByRole } = renderComponent();

    await expect.element(getByRole('tab', { selected: true })).toHaveTextContent('All Launches');
    await expect.element(getByRole('tablist')).toMatchScreenshot('all launches selected');

    await getByRole('tab', { name: 'Successful Launches' }).click();
    await expect.element(getByRole('tab', { selected: true })).toHaveTextContent('Successful Launches');

    await getByRole('tab', { name: 'My Favorites' }).click();
    await expect.element(getByRole('tab', { selected: true })).toHaveTextContent('My Favorites');

    await getByRole('tab', { name: 'With Crew' }).click();
    await expect.element(getByRole('tab', { selected: true })).toHaveTextContent('With Crew');

    await getByRole('tab', { name: 'Failed Launches' }).click();
    await expect.element(getByRole('tab', { selected: true })).toHaveTextContent('Failed Launches');

    await expect.element(getByRole('tablist')).toMatchScreenshot('failed launches selected');
  });

  test('filter launches with search term', async () => {
    await page.viewport(1280, 720);
    const { getByRole } = renderComponent();

    await expect.element(getByRole('heading', { name: 'FalconSat' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'CRS-12' })).toBeVisible();
    await getByRole('textbox', { name: 'FalconSat' }).fill('CRS-12');
    await expect.element(getByRole('heading', { name: 'FalconSat' })).not.toBeInTheDocument();
    await expect.element(getByRole('heading', { name: 'CRS-12' })).toBeVisible();

    await getByRole('textbox', { name: 'FalconSat' }).fill('');
    await expect.element(getByRole('heading', { name: 'FalconSat' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'CRS-12' })).toBeVisible();

    await getByRole('textbox', { name: 'FalconSat' }).fill('not a launch');
    await expect.element(getByRole('heading', { name: 'FalconSat' })).not.toBeInTheDocument();
    await expect.element(getByRole('heading', { name: 'CRS-12' })).not.toBeInTheDocument();
  });

  test('Empty Launches - refetch', async ({ worker }) => {
    await page.viewport(1280, 720);
    worker.use(
      http.post('https://api.spacexdata.com/v5/launches/query', () => {
        return HttpResponse.json({ docs: [] });
      })
    );

    const { getByRole, baseElement } = renderComponent();

    await expect(baseElement).toMatchScreenshot('empty launches', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });

    worker.use(
      http.post('https://api.spacexdata.com/v5/launches/query', () => {
        return HttpResponse.json({
          docs: demoDocs,
        });
      })
    );

    await getByRole('button', { name: 'Reload Launches' }).click();

    await expect.element(getByRole('button', { name: 'Reload Launches' })).not.toBeInTheDocument();

    await expect(baseElement).toMatchScreenshot('empty launches after reload', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  test('Error Launches - refetch', async ({ worker }) => {
    await page.viewport(1280, 720);
    worker.use(
      http.post('https://api.spacexdata.com/v5/launches/query', () => {
        // Triggers an error
        return new HttpResponse({ docs: [] });
      })
    );

    const { getByRole, baseElement } = renderComponent();

    await expect(baseElement).toMatchScreenshot('error launches', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });

    worker.use(
      http.post('https://api.spacexdata.com/v5/launches/query', () => {
        return HttpResponse.json({
          docs: demoDocs,
        });
      })
    );

    await getByRole('button', { name: 'Reload Launches' }).click();

    await expect.element(getByRole('button', { name: 'Reload Launches' })).not.toBeInTheDocument();

    await expect(baseElement).toMatchScreenshot('empty launches after reload', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  test('shows skeleton cards during loading', async ({ worker }) => {
    worker.use(
      http.post('https://api.spacexdata.com/v5/launches/query', async () => {
        await delay('infinite');

        return HttpResponse.json({ docs: [] });
      })
    );

    const { baseElement, getByRole } = renderComponent();

    await expect(baseElement).toMatchScreenshot('skeleton loader launches', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  test('dark mode enabled', async () => {
    await page.viewport(1280, 720);

    const { baseElement, getByRole } = renderComponent(true);

    await expect(baseElement).toMatchScreenshot('dark mode', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });
});
