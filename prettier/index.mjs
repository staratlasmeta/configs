/**
 * @type {import('prettier').Options}
 */
export const base = {
  singleQuote: true,
  trailingComma: 'all',
  plugins: ['prettier-plugin-organize-imports'],
};

/**
 * @param config {string} Tailwind config file path
 * @return {import('prettier').Options}
 */
export const tailwind = (config) => ({
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindConfig: config,
});

/**
 * @param configs {import('prettier').Options[]} Configs to combine
 * @return {import('prettier').Options}
 */
export function combineConfigs(...configs) {
  return configs.reduce(
    (acc, config) => ({
      ...acc,
      ...config,
      plugins: [...(acc.plugins ?? []), ...(config.plugins ?? [])],
    }),
    {},
  );
}
