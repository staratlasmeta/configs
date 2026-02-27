import type { UserConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid-oxc';
import solidSvgPlugin from 'vite-plugin-solid-svg';
/**
 * Config for enabling the OXC-based SolidJS plugin and solid-svg plugin.
 * @param options - The options for this config.
 * @param options.solidPlugin - The options for the solid plugin (merged over internal defaults).
 * @param options.solidSvgPlugin - The options for the solid svg plugin.
 */
export declare const solidConfig: (options?: {
    solidPlugin?: Parameters<typeof solidPlugin>[0];
    solidSvgPlugin?: Parameters<typeof solidSvgPlugin>[0];
}) => UserConfig;
//# sourceMappingURL=solid.d.ts.map