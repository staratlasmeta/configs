"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.combineConfigs = combineConfigs;
/**
 * Will overwrite with later values.
 * Not completely correct, may need to update if some combine wrong.
 * @param configs - The configs to combine.
 */
function combineConfigs() {
    var configs = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        configs[_i] = arguments[_i];
    }
    return configs.reduce(function (acc, config) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        acc.root = (_a = config.root) !== null && _a !== void 0 ? _a : acc.root;
        acc.base = (_b = config.base) !== null && _b !== void 0 ? _b : acc.base;
        acc.mode = (_c = config.mode) !== null && _c !== void 0 ? _c : acc.mode;
        acc.cacheDir = (_d = config.cacheDir) !== null && _d !== void 0 ? _d : acc.cacheDir;
        acc.define = __assign(__assign({}, acc.define), config.define);
        if (config.plugins !== undefined) {
            acc.plugins = __spreadArray(__spreadArray([], ((_e = acc.plugins) !== null && _e !== void 0 ? _e : []), true), config.plugins, true);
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
                acc.assetsInclude = __spreadArray(__spreadArray([], normalizeArray(acc.assetsInclude), true), normalizeArray(config.assetsInclude), true);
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
        acc.logLevel = (_f = config.logLevel) !== null && _f !== void 0 ? _f : acc.logLevel;
        acc.customLogger = (_g = config.customLogger) !== null && _g !== void 0 ? _g : acc.customLogger;
        acc.clearScreen = (_h = config.clearScreen) !== null && _h !== void 0 ? _h : acc.clearScreen;
        acc.envDir = (_j = config.envDir) !== null && _j !== void 0 ? _j : acc.envDir;
        if (config.envPrefix !== undefined) {
            acc.envPrefix = __spreadArray(__spreadArray([], normalizeArray(acc.envPrefix), true), normalizeArray(config.envPrefix), true);
        }
        acc.worker = combineWorker(acc.worker, config.worker);
        acc.appType = (_k = config.appType) !== null && _k !== void 0 ? _k : acc.appType;
        return acc;
    }, {});
}
function normalizeArray(value) {
    return Array.isArray(value) ? value : value === undefined ? [] : [value];
}
function combineResolve(c1, c2) {
    return __assign(__assign(__assign({}, c1), c2), { alias: __assign(__assign({}, c1 === null || c1 === void 0 ? void 0 : c1.alias), c2 === null || c2 === void 0 ? void 0 : c2.alias) });
}
function combineHtml(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineCss(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineJson(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineEsbuild(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineServer(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineBuild(c1, c2) {
    return __assign(__assign(__assign({}, c1), c2), { rollupOptions: combineRollupOptions(c1 === null || c1 === void 0 ? void 0 : c1.rollupOptions, c2 === null || c2 === void 0 ? void 0 : c2.rollupOptions) });
}
function combineRollupOptions(c1, c2) {
    return __assign(__assign(__assign({}, c1), c2), { plugins: combineRollupPlugins(c1 === null || c1 === void 0 ? void 0 : c1.plugins, c2 === null || c2 === void 0 ? void 0 : c2.plugins) });
}
function combineRollupPlugins(c1, c2) {
    return [c1, c2];
}
function combinePreview(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineOptimizeDeps(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineSsr(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineExperimental(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineLegacy(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
function combineWorker(c1, c2) {
    return __assign(__assign({}, c1), c2);
}
