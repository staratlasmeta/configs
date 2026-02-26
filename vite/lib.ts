import type { InputOption } from 'rollup';
import autoExternal from 'rollup-plugin-auto-external';
import type { UserConfig } from 'vite';
import dtsPlugin from 'vite-plugin-dts';

/**
 * Config for creating a library.
 * @param entryName - The entry file name.
 * @param options - The options for this config.
 * @param options.dtsPlugin - The options for the dts plugin.
 * @param options.autoExternal - The options for the auto external plugin.
 */
export const libConfig = (
  entryName: InputOption,
  options: {
    dtsPlugin?: Parameters<typeof dtsPlugin>[0];
    autoExternal?: Parameters<typeof autoExternal>[0];
  } = {},
): UserConfig => ({
  build: {
    emptyOutDir: true,
    lib: {
      entry: entryName,
      fileName: (format) => `dist.${format}.js`,
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: [
        'solid-js',
        'react',
        'zod',
        new RegExp('^solid-js/.*'),
        new RegExp('^react/.*'),
        new RegExp('^@solidjs/.*'),
        new RegExp('^zod/.*'),
        new RegExp('^@solana/.*'),
      ],
      plugins: [() => autoExternal(options.autoExternal)],
    },
    sourcemap: true,
    target: 'esnext',
  },
  plugins: [dtsPlugin({ rollupTypes: true, ...options.dtsPlugin })],
});
