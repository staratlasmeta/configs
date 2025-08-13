'use strict';

var typescript = require('eslint-plugin-solid/configs/typescript');
var eslint = require('@eslint/js');
var eslintPrettier = require('eslint-plugin-prettier/recommended');
var unusedImports = require('eslint-plugin-unused-imports');
var tseslint = require('typescript-eslint');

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

exports.solid = typescript;
exports.base = base;
//# sourceMappingURL=cjs.js.map
