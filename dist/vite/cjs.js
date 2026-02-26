'use strict';

var cleanupPlugin = require('rollup-plugin-cleanup');
var vitePlugin = require('@crxjs/vite-plugin');
var autoExternal = require('rollup-plugin-auto-external');
var dtsPlugin = require('vite-plugin-dts');
var vitePluginNodePolyfills = require('vite-plugin-node-polyfills');
var solidPlugin = require('vite-plugin-solid-oxc');
var solidSvgPlugin = require('vite-plugin-solid-svg');
var autoprefixer = require('autoprefixer');
var tailwindcss = require('tailwindcss');

/**
 * Config for cleaning build using `rollup-plugin-cleanup`.
 * @param options - The options for this config.
 * @param options.cleanupPlugin - The options for the cleanup plugin.
 */
const cleanupConfig = (options = {}) => ({
    build: {
        rollupOptions: {
            plugins: [
                () => cleanupPlugin({
                    comments: [],
                    extensions: ['js', 'jsx', 'mjs', 'ts', 'tsx', 'mts'],
                    ...options.cleanupPlugin,
                }),
            ],
        },
    },
});

/**
 * Will overwrite with later values.
 * Not completely correct, may need to update if some combine wrong.
 * @param configs - The configs to combine.
 */
function combineConfigs(...configs) {
    return configs.reduce((acc, config) => {
        acc.root = config.root ?? acc.root;
        acc.base = config.base ?? acc.base;
        acc.mode = config.mode ?? acc.mode;
        acc.cacheDir = config.cacheDir ?? acc.cacheDir;
        acc.define = { ...acc.define, ...config.define };
        if (config.plugins !== undefined) {
            acc.plugins = [...(acc.plugins ?? []), ...config.plugins];
        }
        acc.resolve = combineResolve(acc.resolve, config.resolve);
        acc.html = combineHtml(acc.html, config.html);
        acc.css = combineCss(acc.css, config.css);
        acc.json = combineJson(acc.json, config.json);
        if (config.assetsInclude !== undefined) {
            if (acc.assetsInclude === undefined) {
                acc.assetsInclude = normalizeArray(config.assetsInclude);
            }
            else {
                acc.assetsInclude = [
                    ...normalizeArray(acc.assetsInclude),
                    ...normalizeArray(config.assetsInclude),
                ];
            }
        }
        acc.esbuild = combineEsbuild(acc.esbuild, config.esbuild);
        acc.server = combineServer(acc.server, config.server);
        acc.build = combineBuild(acc.build, config.build);
        acc.preview = combinePreview(acc.preview, config.preview);
        acc.optimizeDeps = combineOptimizeDeps(acc.optimizeDeps, config.optimizeDeps);
        acc.ssr = combineSsr(acc.ssr, config.ssr);
        acc.experimental = combineExperimental(acc.experimental, config.experimental);
        acc.legacy = combineLegacy(acc.legacy, config.legacy);
        acc.logLevel = config.logLevel ?? acc.logLevel;
        acc.customLogger = config.customLogger ?? acc.customLogger;
        acc.clearScreen = config.clearScreen ?? acc.clearScreen;
        acc.envDir = config.envDir ?? acc.envDir;
        if (config.envPrefix !== undefined) {
            acc.envPrefix = [...normalizeArray(acc.envPrefix), ...normalizeArray(config.envPrefix)];
        }
        acc.worker = combineWorker(acc.worker, config.worker);
        acc.appType = config.appType ?? acc.appType;
        return acc;
    }, {});
}
function normalizeArray(value) {
    return Array.isArray(value) ? value : (value === undefined ? [] : [value]);
}
function combineResolve(c1, c2) {
    const alias = [];
    const c1Alias = c1?.alias;
    if (c1Alias !== undefined) {
        if (Array.isArray(c1?.alias)) {
            const c1AliasArray = c1Alias;
            for (const value of c1AliasArray) {
                alias.push(value);
            }
        }
        else {
            const c1AliasObject = c1Alias;
            for (const [key, value] of Object.entries(c1AliasObject)) {
                alias.push({ find: key, replacement: value });
            }
        }
    }
    const c2Alias = c2?.alias;
    if (c2Alias !== undefined) {
        if (Array.isArray(c2?.alias)) {
            const c2AliasArray = c2Alias;
            for (const value of c2AliasArray) {
                alias.push(value);
            }
        }
        else {
            const c2AliasObject = c2Alias;
            for (const [key, value] of Object.entries(c2AliasObject)) {
                alias.push({ find: key, replacement: value });
            }
        }
    }
    return {
        ...c1,
        ...c2,
        alias,
    };
}
function combineHtml(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineCss(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineJson(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineEsbuild(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineServer(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineBuild(c1, c2) {
    return {
        ...c1,
        ...c2,
        rollupOptions: combineRollupOptions(c1?.rollupOptions, c2?.rollupOptions),
    };
}
function combineRollupOptions(c1, c2) {
    return {
        ...c1,
        ...c2,
        plugins: combineRollupPlugins(c1?.plugins, c2?.plugins),
    };
}
function combineRollupPlugins(c1, c2) {
    return [c1, c2];
}
function combinePreview(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineOptimizeDeps(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineSsr(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineExperimental(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineLegacy(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}
function combineWorker(c1, c2) {
    return {
        ...c1,
        ...c2,
    };
}

/**
 * Config for building browser extensions.
 * @param manifest - The manifest for the extension.
 * @param options - The options for this config.
 * @param options.crx - The options for the crx plugin.
 */
const extensionConfig = (manifest, options = {}) => ({
    plugins: [vitePlugin.crx({ manifest, ...options.crx })],
});

/**
 * Config for creating a library.
 * @param entryName - The entry file name.
 * @param options - The options for this config.
 * @param options.dtsPlugin - The options for the dts plugin.
 * @param options.autoExternal - The options for the auto external plugin.
 */
const libConfig = (entryName, options = {}) => ({
    build: {
        emptyOutDir: true,
        lib: {
            entry: entryName,
            fileName: (format) => `dist.${format}.js`,
            formats: ['es', 'cjs'],
        },
        rollupOptions: {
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
            plugins: [() => autoExternal(options.autoExternal)],
        },
        sourcemap: true,
        target: 'esnext',
    },
    plugins: [dtsPlugin({ rollupTypes: true, ...options.dtsPlugin })],
});

/**
 * Config for enabling node polyfills.
 * @param options - The options for this config.
 * @param options.nodePolyfills - The options for the node polyfills plugin.
 */
const polyfillConfig = (options = {}) => ({
    plugins: [vitePluginNodePolyfills.nodePolyfills(options.nodePolyfills)],
});

/**
 * Config for enabling the OXC-based SolidJS plugin and solid-svg plugin.
 * @param options - The options for this config.
 * @param options.solidPlugin - The options for the solid plugin (merged over internal defaults).
 * @param options.solidSvgPlugin - The options for the solid svg plugin.
 */
const solidConfig = (options = {}) => ({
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

/**
 * Config for enabling Tailwind CSS.
 */
const tailwindConfig = () => ({
    css: {
        postcss: {
            plugins: [tailwindcss, autoprefixer],
        },
    },
});

exports.cleanupConfig = cleanupConfig;
exports.combineConfigs = combineConfigs;
exports.extensionConfig = extensionConfig;
exports.libConfig = libConfig;
exports.polyfillConfig = polyfillConfig;
exports.solidConfig = solidConfig;
exports.tailwindConfig = tailwindConfig;
//# sourceMappingURL=cjs.js.map
