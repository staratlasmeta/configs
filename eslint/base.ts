import eslint from '@eslint/js';
import eslintPrettier from 'eslint-plugin-prettier/recommended';
import unusedImports from 'eslint-plugin-unused-imports';
import type { ConfigArray } from 'typescript-eslint';
import tseslint from 'typescript-eslint';

export const base = (
  tsconfigRootDir: string,
  tsConfig: string,
  allowDefaultProject?: string[],
): ConfigArray =>
  tseslint.config(
    eslint.configs.recommended,
    tseslint.configs.strictTypeChecked,
    {
      languageOptions: {
        parserOptions: {
          projectService: {
            allowDefaultProject,
            defaultProject: tsConfig,
          },
          tsconfigRootDir,
        },
      },
    },
    {
      plugins: {
        'unused-imports': unusedImports,
      },
      rules: {
        '@typescript-eslint/no-unused-vars': 'off',
        'import/no-unresolved': 'off',
        'no-console': 'off',
        'no-restricted-syntax': 'off',
        'unused-imports/no-unused-imports': 'warn',
        'unused-imports/no-unused-vars': [
          'warn',
          {
            args: 'after-used',
            argsIgnorePattern: '^_',
            vars: 'all',
            varsIgnorePattern: '^_',
          },
        ],
      },
    },
    eslintPrettier,
    {
      ignores: ['**/dist/**/*', '**/node_modules/**/*'],
    },
  );
