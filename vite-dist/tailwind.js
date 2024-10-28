"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tailwindConfig = void 0;
var autoprefixer_1 = require("autoprefixer");
var tailwindcss_1 = require("tailwindcss");
/**
 * Config for enabling Tailwind CSS.
 */
var tailwindConfig = function () { return ({
    css: {
        postcss: {
            plugins: [tailwindcss_1.default, autoprefixer_1.default],
        },
    },
}); };
exports.tailwindConfig = tailwindConfig;
