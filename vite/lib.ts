import { InputOption } from 'rollup';
import autoExternal from 'rollup-plugin-auto-external';
import { UserConfig } from 'vite';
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
  plugins: [dtsPlugin({ rollupTypes: true, ...options.dtsPlugin })],
  build: {
    rollupOptions: {
      plugins: [() => autoExternal(options.autoExternal)],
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
    },
    lib: {
      entry: entryName,
      formats: ['es', 'cjs'],
      fileName: (format) => `dist.${format}.js`,
    },
    target: 'esnext',
    sourcemap: true,
    emptyOutDir: true,
  },
});
