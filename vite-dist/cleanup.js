import cleanupPlugin from 'rollup-plugin-cleanup';
/**
 * Config for cleaning build using `rollup-plugin-cleanup`.
 * @param options - The options for this config.
 * @param options.cleanupPlugin - The options for the cleanup plugin.
 */
export const cleanupConfig = (options = {}) => ({
    build: {
        rollupOptions: {
            plugins: [
                cleanupPlugin({
                    comments: [],
                    extensions: ['js', 'jsx', 'mjs', 'ts', 'tsx', 'mts'],
                    ...options.cleanupPlugin,
                }),
            ],
        },
    },
});
//# sourceMappingURL=cleanup.js.map