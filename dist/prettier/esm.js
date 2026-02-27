const base = {
    plugins: ['prettier-plugin-organize-imports'],
    singleQuote: true,
    trailingComma: 'all',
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
