import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-vue';
import CardLaunch from '@/domains/mission-control/ui/CardLaunch.vue';
import { createTestingPinia } from '@pinia/testing';
import type { ListLaunch } from '@/domains/mission-control/data/launches/launches.types.ts';

const launchSuccessful: ListLaunch = {
  id: '5eb87d46ffd86e000604b388',
  name: 'CCtCap Demo Mission 2',
  dateUtc: '2020-05-30T19:22:00.000Z',
  success: true,
  details:
    "SpaceX will launch the second demonstration mission of its Crew Dragon vehicle as part of NASA's Commercial Crew Transportation Capability Program (CCtCap), carrying two NASA astronauts to the International Space Station. Barring unexpected developments, this mission will be the first crewed flight to launch from the United States since the end of the Space Shuttle program in 2011. DM-2 demonstrates the Falcon 9 and Crew Dragon's ability to safely transport crew to the space station and back to Earth and it is the last major milestone for certification of Crew Dragon. Initially the mission duration was planned to be no longer than two weeks, however NASA has been considering an extension to as much as six weeks or three months. The astronauts have been undergoing additional training for the possible longer mission.",
  crew: [
    {
      crew: {
        name: 'Robert Behnken',
        agency: 'NASA',
        image: 'https://imgur.com/0smMgMH.png',
        wikipedia: 'https://en.wikipedia.org/wiki/Robert_L._Behnken',
        id: '5ebf1a6e23a9a60006e03a7a',
      },
      role: 'Joint Commander',
    },
    {
      crew: {
        name: 'Douglas Hurley',
        agency: 'NASA',
        image: 'https://i.imgur.com/ooaayWf.png',
        wikipedia: 'https://en.wikipedia.org/wiki/Douglas_G._Hurley',
        id: '5ebf1b7323a9a60006e03a7b',
      },
      role: 'Commander',
    },
  ],
  patch: 'https://images2.imgbox.com/48/a8/LTqq8OrE_o.png',
  image: 'https://live.staticflickr.com/65535/49927519643_b43c6d4c44_o.jpg',
  rocketName: 'Falcon 9',
};

const launchFailed: ListLaunch = {
  id: '5eb87d46ffd86e000604b388',
  name: 'CCtCap Demo Mission 2',
  dateUtc: '2020-05-30T19:22:00.000Z',
  success: false,
  details: null,
  crew: [],
  patch: 'https://images2.imgbox.com/48/a8/LTqq8OrE_o.png',
  image: 'https://live.staticflickr.com/65535/49927519643_b43c6d4c44_o.jpg',
  rocketName: 'Falcon 9',
};

function renderComponent(launch: ListLaunch) {
  return render(CardLaunch, {
    props: {
      launch,
    },
    global: {
      plugins: [
        createTestingPinia({
          stubActions: false,
          createSpy: vi.fn,
        }),
      ],
    },
  });
}

describe('CardLaunch', () => {
  describe('when the launch is successful', () => {
    it('displays launch meta data', async () => {
      const { getByRole, getByText, getByAltText, baseElement } = renderComponent(launchSuccessful);

      await expect.element(getByRole('heading', { name: launchSuccessful.name })).toBeVisible();
      await expect.element(getByText('May 30, 2020 at 9:22:00 PM • Falcon 9')).toBeVisible();
      await expect.element(getByAltText(`Mission Patch for ${launchSuccessful.name}`)).toBeVisible();

      await expect.element(getByRole('heading', { name: 'Crew' })).toBeVisible();
      await expect.element(getByRole('link')).toHaveLength(2);
      await expect.element(getByRole('button', { name: 'Show Launch Images' })).toBeVisible();
      await expect.element(getByText('Success')).toBeVisible();

      await expect(baseElement).toMatchScreenshot('successful launch', {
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

  describe('when the launch failed', () => {
    it('displays launch meta data', async () => {
      const { getByText, baseElement, getByRole } = renderComponent(launchFailed);
      await expect.element(getByText('Failed')).toBeVisible();

      await expect(baseElement).toMatchScreenshot('failed launch', {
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

  it('shows mission details in a popover', async () => {
    const { getByRole, baseElement, getByAltText } = renderComponent(launchSuccessful);

    await expect.element(getByRole('dialog', { name: 'Mission Patch for' })).not.toBeInTheDocument();
    await getByAltText(`Mission Patch for ${launchSuccessful.name}`).click();

    await expect.element(getByRole('dialog', { name: 'Mission Patch for' })).toBeVisible();

    await expect(baseElement).toMatchScreenshot('details popover', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  it('can be toggled as a favorite', async () => {
    const { getByRole, baseElement } = renderComponent(launchSuccessful);
    const favoriteButton = getByRole('button', { name: 'Toggle Favorite' });

    await expect.element(favoriteButton).not.toHaveClass('border-yellow-400!');
    await favoriteButton.click();
    await expect.element(favoriteButton).toHaveClass('border-yellow-400!');

    await expect(baseElement).toMatchScreenshot('favorite active', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });

    await favoriteButton.click();
    await expect.element(favoriteButton).not.toHaveClass('border-yellow-400!');
  });

  it('shows the crew members photos on hover', async () => {
    const { getByRole, getByAltText, baseElement } = renderComponent(launchSuccessful);

    await expect.element(getByAltText('Image of')).not.toBeInTheDocument();
    await getByRole('link').first().hover();
    await expect.element(getByAltText('Image of')).toBeVisible();

    await expect(baseElement).toMatchScreenshot('crew member photo', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  it('shows photos of the launch in a dialog', async () => {
    const { getByRole, getByAltText, baseElement } = renderComponent(launchSuccessful);

    await expect.element(getByRole('heading', { name: 'Images of Launch for' })).not.toBeInTheDocument();
    await getByRole('button', { name: 'Show Launch Images' }).click();
    await expect.element(getByRole('heading', { name: 'Images of Launch for' })).toBeVisible();
    await expect.element(getByAltText('Mission Image for')).toBeVisible();

    await expect(baseElement).toMatchScreenshot('mission photo', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img', { includeHidden: true })],
      },
    });
  });
});
