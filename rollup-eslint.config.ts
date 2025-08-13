import typescript from '@rollup/plugin-typescript';
import { RollupOptions } from 'rollup';
import autoExternal from 'rollup-plugin-auto-external';
import tsConfig from './tsconfig/tsconfig.base.json' with { type: 'json' };

export default {
  input: 'eslint/index.ts',
  output: [
    {
      file: 'dist/eslint/cjs.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/eslint/esm.js',
      format: 'esm',
      sourcemap: true,
    },
  ],
  plugins: [
    typescript({
      ...tsConfig,
      compilerOptions: {
        noEmit: false,
      },
      include: ['eslint/**/*'],
    }),
    autoExternal(),
  ],
  external: [
    'eslint-plugin-solid/configs/typescript',
    'eslint-plugin-prettier/recommended',
  ],
} satisfies RollupOptions;
