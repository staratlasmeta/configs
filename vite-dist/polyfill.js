import { nodePolyfills } from 'vite-plugin-node-polyfills';
/**
 * Config for enabling node polyfills.
 * @param options - The options for this config.
 * @param options.nodePolyfills - The options for the node polyfills plugin.
 */
export const polyfillConfig = (options = {}) => ({
    plugins: [nodePolyfills(options.nodePolyfills)],
});
//# sourceMappingURL=polyfill.js.map