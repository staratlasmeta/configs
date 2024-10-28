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
exports.solidConfig = void 0;
var vite_plugin_solid_1 = require("vite-plugin-solid");
var vite_plugin_solid_svg_1 = require("vite-plugin-solid-svg");
/**
 * Config for enabling solid-js and solid-svg plugins.
 * @param options - The options for this config.
 * @param options.solidPlugin - The options for the solid plugin.
 * @param options.solidSvgPlugin - The options for the solid svg plugin.
 */
var solidConfig = function (options) {
    if (options === void 0) { options = {}; }
    return ({
        plugins: [
            (0, vite_plugin_solid_1.default)(options.solidPlugin),
            (0, vite_plugin_solid_svg_1.default)(__assign({ svgo: {} }, options.solidSvgPlugin)),
        ],
    });
};
exports.solidConfig = solidConfig;
