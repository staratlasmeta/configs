import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';
import type { UserConfig } from 'vite';

/**
 * Config for enabling Tailwind CSS.
 */
export const tailwindConfig = (): UserConfig => ({
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
});
