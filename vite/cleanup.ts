import cleanupPlugin from 'rollup-plugin-cleanup';
import { UserConfig } from 'vite';

/**
 * Config for cleaning build using `rollup-plugin-cleanup`.
 * @param options - The options for this config.
 * @param options.cleanupPlugin - The options for the cleanup plugin.
 */
export const cleanupConfig = (
  options: { cleanupPlugin?: Parameters<typeof cleanupPlugin>[0] } = {},
): UserConfig => ({
  build: {
    rollupOptions: {
      plugins: [
        async () =>
          cleanupPlugin({
            comments: [],
            extensions: ['js', 'jsx', 'mjs', 'ts', 'tsx', 'mts'],
            ...options.cleanupPlugin,
          }),
      ],
    },
  },
});
