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
Object.defineProperty(exports, "__esModule", { value: true });
exports.libConfig = void 0;
var rollup_plugin_auto_external_1 = require("rollup-plugin-auto-external");
var vite_plugin_dts_1 = require("vite-plugin-dts");
/**
 * Config for creating a library.
 * @param entryName - The entry file name.
 * @param options - The options for this config.
 * @param options.dtsPlugin - The options for the dts plugin.
 * @param options.autoExternal - The options for the auto external plugin.
 */
var libConfig = function (entryName, options) {
    if (options === void 0) { options = {}; }
    return ({
        plugins: [(0, vite_plugin_dts_1.default)(__assign({ rollupTypes: true }, options.dtsPlugin))],
        build: {
            rollupOptions: {
                plugins: [(0, rollup_plugin_auto_external_1.default)(options.autoExternal)],
                external: [
                    'solid-js',
                    'solid-js/web',
                    'solid-js/store',
                    'solid-js/jsx-runtime',
                    'react',
                    'react/jsx-runtime',
                ],
            },
            lib: {
                entry: entryName,
                formats: ['es', 'cjs'],
                fileName: function (format) { return "dist.".concat(format, ".js"); },
            },
            target: 'esnext',
            sourcemap: true,
            emptyOutDir: true,
        },
    });
};
exports.libConfig = libConfig;
