import type { UserConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
/**
 * Config for enabling node polyfills.
 * @param options - The options for this config.
 * @param options.nodePolyfills - The options for the node polyfills plugin.
 */
export declare const polyfillConfig: (options?: {
    nodePolyfills?: Parameters<typeof nodePolyfills>[0];
}) => UserConfig;
//# sourceMappingURL=polyfill.d.ts.map