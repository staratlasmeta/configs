import typescript from '@rollup/plugin-typescript';
import path from 'node:path';
import type { RollupOptions } from 'rollup';
import autoExternal from 'rollup-plugin-auto-external';
import tsConfig from './tsconfig/tsconfig.base.json' with { type: 'json' };

export default {
  input: 'vite/index.ts',
  output: [
    {
      file: 'dist/vite/cjs.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/vite/esm.js',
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
      include: ['vite/**/*.ts'],
    }),
    autoExternal({
      builtins: true,
      dependencies: true,
      packagePath: path.resolve(process.cwd(), 'package.json'),
      peerDependencies: true,
    }),
  ],
} satisfies RollupOptions;
