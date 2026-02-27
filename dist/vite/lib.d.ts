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
export declare const libConfig: (entryName: InputOption, options?: {
    dtsPlugin?: Parameters<typeof dtsPlugin>[0];
    autoExternal?: Parameters<typeof autoExternal>[0];
}) => UserConfig;
//# sourceMappingURL=lib.d.ts.map