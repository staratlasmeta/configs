import { crx } from '@crxjs/vite-plugin';
/**
 * Config for building browser extensions.
 * @param manifest - The manifest for the extension.
 * @param options - The options for this config.
 * @param options.crx - The options for the crx plugin.
 */
export const extensionConfig = (manifest, options = {}) => ({
    plugins: [crx({ manifest, ...options.crx })],
});
//# sourceMappingURL=extension.js.map