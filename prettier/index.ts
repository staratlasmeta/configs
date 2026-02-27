import type { Options } from 'prettier';

export const base: Options = {
  plugins: ['prettier-plugin-organize-imports'],
  singleQuote: true,
  trailingComma: 'all',
};

export const tailwind = (config: string): Options => ({
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindConfig: config,
});

export function combineConfigs(...configs: Options[]): Options {
  return configs.reduce(
    (acc, config) => ({
      ...acc,
      ...config,
      plugins: [...(acc.plugins ?? []), ...(config.plugins ?? [])],
    }),
    {},
  );
}
