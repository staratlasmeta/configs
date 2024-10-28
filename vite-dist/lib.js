import autoExternal from 'rollup-plugin-auto-external';
import dtsPlugin from 'vite-plugin-dts';
/**
 * Config for creating a library.
 * @param entryName - The entry file name.
 * @param options - The options for this config.
 * @param options.dtsPlugin - The options for the dts plugin.
 * @param options.autoExternal - The options for the auto external plugin.
 */
export const libConfig = (entryName, options = {}) => ({
    plugins: [dtsPlugin({ rollupTypes: true, ...options.dtsPlugin })],
    build: {
        rollupOptions: {
            plugins: [autoExternal(options.autoExternal)],
            external: [
                'solid-js',
                'solid-js/web',
                'solid-js/store',
                'solid-js/jsx-runtime',
                'react',
                'react/jsx-runtime',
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
//# sourceMappingURL=lib.js.map