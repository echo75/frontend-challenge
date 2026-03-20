import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-vue';
import ErrorLaunches from '@/domains/mission-control/ui/ErrorLaunches.vue';

describe('ErrorLaunches', () => {
  it('renders correctly', async () => {
    const { getByText, getByRole } = render(ErrorLaunches);

    await expect.element(getByText('Error loading the Launches')).toBeVisible();
    await expect.element(getByText('Try reloading the Launches')).toBeVisible();
    await expect.element(getByRole('button', { name: 'Reload Launches' })).toBeVisible();
  });

  it('renders correctly', async () => {
    const { baseElement, getByRole } = render(ErrorLaunches);

    await expect(baseElement).toMatchScreenshot('error launches', {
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
    const wrapper = render(ErrorLaunches);

    await wrapper.getByRole('button', { name: 'Reload Launches' }).click();

    expect(wrapper.emitted('reload')).toBeTruthy();
  });
});
