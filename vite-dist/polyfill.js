"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.polyfillConfig = void 0;
var vite_plugin_node_polyfills_1 = require("vite-plugin-node-polyfills");
/**
 * Config for enabling node polyfills.
 * @param options - The options for this config.
 * @param options.nodePolyfills - The options for the node polyfills plugin.
 */
var polyfillConfig = function (options) {
    if (options === void 0) { options = {}; }
    return ({
        plugins: [(0, vite_plugin_node_polyfills_1.nodePolyfills)(options.nodePolyfills)],
    });
};
exports.polyfillConfig = polyfillConfig;
