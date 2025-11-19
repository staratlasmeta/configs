import typescript from '@rollup/plugin-typescript';
import path from 'path';
import { RollupOptions } from 'rollup';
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
      peerDependencies: true,
      packagePath: path.resolve(process.cwd(), 'package.json'),
    }),
  ],
} satisfies RollupOptions;
