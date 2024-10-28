import { UserConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import solidSvgPlugin from 'vite-plugin-solid-svg';

/**
 * Config for enabling solid-js and solid-svg plugins.
 * @param options - The options for this config.
 * @param options.solidPlugin - The options for the solid plugin.
 * @param options.solidSvgPlugin - The options for the solid svg plugin.
 */
export const solidConfig = (
  options: {
    solidPlugin?: Parameters<typeof solidPlugin>[0];
    solidSvgPlugin?: Parameters<typeof solidSvgPlugin>[0];
  } = {},
): UserConfig => ({
  plugins: [
    solidPlugin(options.solidPlugin),
    solidSvgPlugin({ svgo: {}, ...options.solidSvgPlugin }),
  ],
});
