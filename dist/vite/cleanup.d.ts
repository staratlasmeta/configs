import cleanupPlugin from 'rollup-plugin-cleanup';
import type { UserConfig } from 'vite';
/**
 * Config for cleaning build using `rollup-plugin-cleanup`.
 * @param options - The options for this config.
 * @param options.cleanupPlugin - The options for the cleanup plugin.
 */
export declare const cleanupConfig: (options?: {
    cleanupPlugin?: Parameters<typeof cleanupPlugin>[0];
}) => UserConfig;
//# sourceMappingURL=cleanup.d.ts.map