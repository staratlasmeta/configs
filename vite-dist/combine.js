/**
 * Will overwrite with later values.
 * Not completely correct, may need to update if some combine wrong.
 * @param configs - The configs to combine.
 */
export function combineConfigs(...configs) {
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
            acc.envPrefix = [
                ...normalizeArray(acc.envPrefix),
                ...normalizeArray(config.envPrefix),
            ];
        }
        acc.worker = combineWorker(acc.worker, config.worker);
        acc.appType = config.appType ?? acc.appType;
        return acc;
    }, {});
}
function normalizeArray(value) {
    return Array.isArray(value) ? value : value === undefined ? [] : [value];
}
function combineResolve(c1, c2) {
    return {
        ...c1,
        ...c2,
        alias: { ...c1?.alias, ...c2?.alias },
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
//# sourceMappingURL=combine.js.map