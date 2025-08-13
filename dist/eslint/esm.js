export { default as solid } from 'eslint-plugin-solid/configs/typescript';
import eslint from '@eslint/js';
import eslintPrettier from 'eslint-plugin-prettier/recommended';
import unusedImports from 'eslint-plugin-unused-imports';
import tseslint from 'typescript-eslint';

const base = (tsconfigRootDir, tsConfig, allowDefaultProject) => tseslint.config(eslint.configs.recommended, tseslint.configs.strictTypeChecked, {
    languageOptions: {
        parserOptions: {
            projectService: {
                defaultProject: tsConfig,
                allowDefaultProject,
            },
            tsconfigRootDir,
        },
    },
}, {
    plugins: {
        'unused-imports': unusedImports,
    },
    rules: {
        '@typescript-eslint/no-unused-vars': 'off',
        'unused-imports/no-unused-imports': 'warn',
        'unused-imports/no-unused-vars': [
            'warn',
            {
                vars: 'all',
                varsIgnorePattern: '^_',
                args: 'after-used',
                argsIgnorePattern: '^_',
            },
        ],
        'no-console': 'off',
        'no-restricted-syntax': 'off',
        'import/no-unresolved': 'off',
    },
}, eslintPrettier, {
    ignores: ['**/dist/**/*', '**/node_modules/**/*'],
});

export { base };
//# sourceMappingURL=esm.js.map
