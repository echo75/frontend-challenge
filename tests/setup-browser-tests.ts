import { config } from 'vitest-browser-vue';
import '@/style.css';
// @ts-expect-error - weird type inference
import i18n from '@/i18n';

config.global.plugins = [i18n];
