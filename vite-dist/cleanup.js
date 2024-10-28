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
exports.cleanupConfig = void 0;
var rollup_plugin_cleanup_1 = require("rollup-plugin-cleanup");
/**
 * Config for cleaning build using `rollup-plugin-cleanup`.
 * @param options - The options for this config.
 * @param options.cleanupPlugin - The options for the cleanup plugin.
 */
var cleanupConfig = function (options) {
    if (options === void 0) { options = {}; }
    return ({
        build: {
            rollupOptions: {
                plugins: [
                    (0, rollup_plugin_cleanup_1.default)(__assign({ comments: [], extensions: ['js', 'jsx', 'mjs', 'ts', 'tsx', 'mts'] }, options.cleanupPlugin)),
                ],
            },
        },
    });
};
exports.cleanupConfig = cleanupConfig;
