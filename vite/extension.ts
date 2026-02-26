import type { ManifestV3Export } from '@crxjs/vite-plugin';
import { crx } from '@crxjs/vite-plugin';
import type { UserConfig } from 'vite';

/**
 * Config for building browser extensions.
 * @param manifest - The manifest for the extension.
 * @param options - The options for this config.
 * @param options.crx - The options for the crx plugin.
 */
export const extensionConfig = (
  manifest: ManifestV3Export,
  options: {
    crx?: Exclude<Parameters<typeof crx>[0], 'manifest'>;
  } = {},
): UserConfig => ({
  plugins: [crx({ manifest, ...options.crx })],
});
