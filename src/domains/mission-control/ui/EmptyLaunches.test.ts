import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-vue';
import EmptyLaunches from '@/domains/mission-control/ui/EmptyLaunches.vue';

describe('EmptyLaunches', () => {
  it('renders correctly', async () => {
    const { getByText, getByRole } = render(EmptyLaunches);

    await expect.element(getByText('No launches found')).toBeVisible();
    await expect
      .element(getByText('Your filters might be too narrow. Try adjusting them to see more launches.'))
      .toBeVisible();
    await expect.element(getByRole('button', { name: 'Reload Launches' })).toBeVisible();
  });

  it('renders correctly', async () => {
    const { baseElement, getByRole } = render(EmptyLaunches);

    await expect(baseElement).toMatchScreenshot('empty launches', {
      comparatorName: 'pixelmatch',
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.01,
      },
      screenshotOptions: {
        mask: [getByRole('img')],
      },
    });
  });

  it('can trigger a reload of the launches', async () => {
    const wrapper = render(EmptyLaunches);

    await wrapper.getByRole('button', { name: 'Reload Launches' }).click();

    expect(wrapper.emitted('reload')).toBeTruthy();
  });
});
