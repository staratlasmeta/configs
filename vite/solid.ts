import type { UserConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid-oxc';
import solidSvgPlugin from 'vite-plugin-solid-svg';
/**
 * Config for enabling the OXC-based SolidJS plugin and solid-svg plugin.
 * @param options - The options for this config.
 * @param options.solidPlugin - The options for the solid plugin (merged over internal defaults).
 * @param options.solidSvgPlugin - The options for the solid svg plugin.
 */
export const solidConfig = (
  options: {
    solidPlugin?: Parameters<typeof solidPlugin>[0];
    solidSvgPlugin?: Parameters<typeof solidSvgPlugin>[0];
  } = {},
): UserConfig => ({
  plugins: [
    solidPlugin({
      module_name: 'solid-js/web',
      generate: 'dom',
      hydratable: false,
      delegate_events: true,
      wrap_conditionals: true,
      context_to_custom_elements: true,
      ...options.solidPlugin,
    }),
    solidSvgPlugin({ svgo: {}, ...options.solidSvgPlugin }),
  ],
});
