const base = {
    singleQuote: true,
    trailingComma: 'all',
    plugins: ['prettier-plugin-organize-imports'],
};
const tailwind = (config) => ({
    plugins: ['prettier-plugin-tailwindcss'],
    tailwindConfig: config,
});
function combineConfigs(...configs) {
    return configs.reduce((acc, config) => ({
        ...acc,
        ...config,
        plugins: [...(acc.plugins ?? []), ...(config.plugins ?? [])],
    }), {});
}

export { base, combineConfigs, tailwind };
//# sourceMappingURL=esm.js.map
