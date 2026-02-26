import type { UserConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

/**
 * Config for enabling node polyfills.
 * @param options - The options for this config.
 * @param options.nodePolyfills - The options for the node polyfills plugin.
 */
export const polyfillConfig = (
  options: { nodePolyfills?: Parameters<typeof nodePolyfills>[0] } = {},
): UserConfig => ({
  plugins: [nodePolyfills(options.nodePolyfills)],
});
