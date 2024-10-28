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
exports.extensionConfig = void 0;
var vite_plugin_1 = require("@crxjs/vite-plugin");
/**
 * Config for building browser extensions.
 * @param manifest - The manifest for the extension.
 * @param options - The options for this config.
 * @param options.crx - The options for the crx plugin.
 */
var extensionConfig = function (manifest, options) {
    if (options === void 0) { options = {}; }
    return ({
        plugins: [(0, vite_plugin_1.crx)(__assign({ manifest: manifest }, options.crx))],
    });
};
exports.extensionConfig = extensionConfig;
