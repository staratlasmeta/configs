import typescript from '@rollup/plugin-typescript';
import type { RollupOptions } from 'rollup';
import autoExternal from 'rollup-plugin-auto-external';
import tsConfig from './tsconfig/tsconfig.base.json' with { type: 'json' };

export default {
  input: 'prettier/index.ts',
  output: [
    {
      file: 'dist/prettier/cjs.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/prettier/esm.js',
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
      include: ['prettier/**/*'],
    }),
    autoExternal(),
  ],
} satisfies RollupOptions;
